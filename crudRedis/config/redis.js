import redis from 'redis';

const redisClient =redis.createClient({
    port: 6379,
    host: '127.0.0.1'
})

redisClient.on('error', (err) => {
    console.error('Redis error: ', err);
});
redisClient.on('connect', () => {
    console.log('Connected to Redis');
});

(async () => {
    await redisClient.connect();
})();

export default redisClient;