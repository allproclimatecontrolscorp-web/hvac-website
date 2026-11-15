import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
export function makeToken() { return randomBytes(32).toString('hex'); }
export function hashToken(token:string) { return createHash('sha256').update(token).digest('hex'); }
export function authorized(expected:string, provided:string) {
 const a=Buffer.from(expected,'hex'), b=Buffer.from(hashToken(provided),'hex');
 return a.length===b.length && timingSafeEqual(a,b);
}
export function jsonError(message:string,status:number) { return Response.json({error:message},{status}); }
export function sameOrigin(request:Request) {
 const origin=request.headers.get('origin');
 if (!origin) return false;
 const allowed=(process.env.ALLOWED_ORIGIN || '').split(',').map(x=>x.trim()).filter(Boolean);
 return allowed.includes(new URL(origin).origin);
}
