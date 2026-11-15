import { Redis } from '@upstash/redis';
const redis = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN ? Redis.fromEnv() : null;
export async function enforceLimit(key:string, limit=20, windowSeconds=3600) {
 if (!redis) { if (process.env.NODE_ENV==='production') throw new Error('Rate limiter not configured'); return true; }
 const slot=Math.floor(Date.now()/(windowSeconds*1000));
 const redisKey=`allpro:${key}:${slot}`;
 const count=await redis.incr(redisKey);
 if(count===1) await redis.expire(redisKey,windowSeconds+60);
 return count<=limit;
}
