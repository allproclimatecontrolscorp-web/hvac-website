import { prisma } from '../../../../lib/db';
import { safeText } from '../../../../lib/ai';
import { authorized,jsonError,sameOrigin } from '../../../../lib/security';
import { enforceLimit } from '../../../../lib/limits';
export const runtime='nodejs';
export async function POST(req:Request) {
 try {
  if(!sameOrigin(req)) return jsonError('Origin not allowed',403);
  const body=await req.json();
  if(body.website) return Response.json({ok:true}); // honeypot
  const {conversationId,token}=body;
  const name=safeText(body.name,100),phone=safeText(body.phone,40),email=safeText(body.email,200),town=safeText(body.town,120),issue=safeText(body.issue,2000),preferredTime=safeText(body.preferredTime,200);
  if(!name||!town||!issue||!/^\+?[\d\s().-]{10,22}$/.test(phone)) return jsonError('Please enter your name, phone, town and service details.',400);
  const c=typeof conversationId==='string'&&typeof token==='string' ? await prisma.conversation.findUnique({where:{id:conversationId}}):null;
  if(!c||!authorized(c.tokenHash,token)) return jsonError('Please start a chat first.',403);
  if(!await enforceLimit(`lead:${conversationId}`,3,86400)) return jsonError('Request limit reached. Please call us.',429);
  const lead=await prisma.lead.create({data:{conversationId,name,phone,email:email||null,town,issue,preferredTime:preferredTime||null}});
  if(process.env.RESEND_API_KEY && process.env.LEAD_NOTIFICATION_EMAIL && process.env.LEAD_FROM_EMAIL) {
   const html=[['Name',name],['Phone',phone],['Email',email],['Town',town],['Issue',issue],['Preferred time',preferredTime]].map(([k,v])=>`<p><strong>${escapeHtml(k)}</strong>: ${escapeHtml(v)}</p>`).join('');
   try {
    const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.LEAD_FROM_EMAIL,to:[process.env.LEAD_NOTIFICATION_EMAIL],subject:'New All Pro HVAC service inquiry',html})});
    if(!r.ok) console.error('Lead notification failed',r.status);
   } catch(err) { console.error('Lead notification error',err); }
  }
  return Response.json({ok:true,requestId:lead.id,message:'Request received. Our team will review it; no appointment is confirmed.'});
 } catch(e) {console.error('Lead submission failed',e);return jsonError('Unable to submit. Please call 914-479-4884.',500);}
}
function escapeHtml(s:string){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]||c));}
