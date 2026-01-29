import redis from 'redis';

const client = redis.createClient({
    host: "127.0.0.1",
    port: 6379,
});

client.on("connect",()=>{
    console.log("redis connected succesfuly");
});

// client.on("err",(err)=>{
//     console.log(err);
// })

(async ()=>{
    await client.connect();
})();

export default client; 