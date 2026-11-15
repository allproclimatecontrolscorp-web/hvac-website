import { prisma } from '../../../../lib/db';
import { authorized,jsonError,sameOrigin } from '../../../../lib/security';
import { enforceLimit } from '../../../../lib/limits';
export const runtime='nodejs';
export async function POST(req:Request) {
 try {
  if(!sameOrigin(req)) return jsonError('Origin not allowed',403);
  if(!await enforceLimit('delete:'+ (req.headers.get('x-forwarded-for')||'unknown'),20)) return jsonError('Too many requests',429);
  const body=await req.json();
  if(typeof body.conversationId!=='string'||typeof body.token!=='string') return jsonError('Invalid request',400);
  const c=await prisma.conversation.findUnique({where:{id:body.conversationId}});
  if(!c||!authorized(c.tokenHash,body.token)) return jsonError('Unauthorized',403);
  await prisma.conversation.delete({where:{id:c.id}});
  return Response.json({ok:true});
 } catch(e) {console.error('Deletion failed',e);return jsonError('Could not delete chat',500);}
}
