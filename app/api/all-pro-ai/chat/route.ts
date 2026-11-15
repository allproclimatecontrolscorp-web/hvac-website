
import { prisma } from '../../../../lib/db';
import { COMPANY_CONTEXT, safeText } from '../../../../lib/ai';
import {
  authorized,
  hashToken,
  jsonError,
  makeToken,
  sameOrigin,
} from '../../../../lib/security';
import { enforceLimit } from '../../../../lib/limits';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  try {
    if (!sameOrigin(req)) {
      return jsonError('Origin not allowed', 403);
    }

    const body = await req.json();
    const text = safeText(body.message);
    const photo = body.photo;

    const validPhoto =
      photo &&
      typeof photo === 'object' &&
      typeof photo.mime === 'string' &&
      ['image/jpeg', 'image/png', 'image/webp'].includes(photo.mime) &&
      typeof photo.data === 'string' &&
      /^[A-Za-z0-9+/]+={0,2}$/.test(photo.data) &&
      photo.data.length <= 2_800_000;

    if (photo && !validPhoto) {
      return jsonError(
        'Invalid image. Use JPEG, PNG or WebP under 2 MB.',
        400
      );
    }

    if ((!text && !validPhoto) || text.length > 2500) {
      return jsonError('Message must be 1–2500 characters', 400);
    }

    const ip = (req.headers.get('x-forwarded-for') || 'unknown')
      .split(',')[0]
      .trim();

    if (!(await enforceLimit(`chat:${ip}`, 30))) {
      return jsonError(
        'Too many messages. Please try again later.',
        429
      );
    }

    let conversationId = safeText(body.conversationId, 100);
    let token = safeText(body.token, 100);

    if (conversationId && token) {
      const found = await prisma.conversation.findUnique({
        where: { id: conversationId },
      });

      if (!found || !authorized(found.tokenHash, token)) {
        return jsonError('Invalid conversation', 403);
      }
    } else {
      token = makeToken();

      const created = await prisma.conversation.create({
        data: {
          tokenHash: hashToken(token),
        },
      });

      conversationId = created.id;
    }

    const recent = await prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: 'desc' },
      take: 24,
    });

    const messages = [
      ...recent.reverse().map((m) => ({
        role: m.role,
        content: m.content,
      })),
      {
        role: 'user',
        content: validPhoto
          ? [
              {
                type: 'text',
                text:
                  text ||
                  'Please describe what is visible in this HVAC equipment photo. Do not infer a definite diagnosis.',
              },
              {
                type: 'image_url',
                image_url: {
                  url: `data:${photo.mime};base64,${photo.data}`,
                  detail: 'low',
                },
              },
            ]
          : text,
      },
    ];

    if (!process.env.OPENAI_API_KEY) {
      return jsonError('AI service is not configured yet.', 503);
    }

    const model = process.env.OPENAI_CHAT_MODEL || 'gpt-4.1';

    const response = await fetch(
      'https://api.openai.com/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          max_completion_tokens: 650,
          messages: [
            {
              role: 'system',
              content: COMPANY_CONTEXT,
            },
            ...messages,
          ],
        }),
      }
    );

    if (!response.ok) {
      const errorBody = await response.text();

      console.error('OpenAI API request failed:', {
        status: response.status,
        model,
        details: errorBody,
      });

      return jsonError(
        'The assistant is temporarily unavailable. Please call 914-479-4884.',
        502
      );
    }

    const result = await response.json();

    const reply = safeText(
      result.choices?.[0]?.message?.content,
      5000
    );

    if (!reply) {
      console.error('OpenAI returned no message content', {
        model,
        finishReason: result.choices?.[0]?.finish_reason,
      });

      return jsonError('No response received', 502);
    }

    await prisma.$transaction([
      prisma.message.create({
        data: {
          conversationId,
          role: 'user',
          content:
            text ||
            '[Equipment photo submitted — image not retained]',
        },
      }),
      prisma.message.create({
        data: {
          conversationId,
          role: 'assistant',
          content: reply,
        },
      }),
    ]);

    return Response.json({
      reply,
      conversationId,
      token,
    });
  } catch (e) {
    console.error('Chat failed', e);

    return jsonError(
      'Unable to respond right now. Please call 914-479-4884.',
      500
    );
  }
}
