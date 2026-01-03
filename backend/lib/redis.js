import Redis from "ioredis";
import dotenv, { config } from "dotenv"
import { createClient } from "redis"

dotenv.config()
export const redis =new Redis(process.env.UPSTASH_REDIS_URL)

// client.on("error", function(err) {
//   throw err;
// });
// await client.connect()
await redis.set('foo','bar');

// // Disconnect after usage
// await client.disconnect();