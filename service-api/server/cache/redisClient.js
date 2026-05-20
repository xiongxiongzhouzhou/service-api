import Redis from 'ioredis';
const redisClient = (process.env.VALKEY_ENABLED == true || process.env.VALKEY_ENABLED == 'true')? new Redis({host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
    tls: {}}):new Redis(process.env.REDIS_PORT, process.env.REDIS_HOST);

export default redisClient;
