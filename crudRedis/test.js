
import redisClient from "./config/redis.js";

(async () => {
    await redisClient.incr('testKey');
    redisClient.expire('testKey',100);
    const value = await redisClient.get('testKey');
    console.log('Value for testKey:', value);
})();