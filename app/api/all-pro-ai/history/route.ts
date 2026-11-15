import { prisma } from '../../../../lib/db';
import { authorized,jsonError,sameOrigin } from '../../../../lib/security';
export const runtime='nodejs';
export async function POST(req:Request) {
 if(!sameOrigin(req)) return jsonError('Origin not allowed',403);
 const {conversationId,token}=await req.json();
 if(typeof conversationId!=='string'||typeof token!=='string') return jsonError('Invalid request',400);
 const c=await prisma.conversation.findUnique({where:{id:conversationId}});
 if(!c||!authorized(c.tokenHash,token)) return jsonError('Unauthorized',403);
 const messages=await prisma.message.findMany({where:{conversationId},orderBy:{createdAt:'asc'},take:100,select:{role:true,content:true,createdAt:true}});
 return Response.json({messages});
}
