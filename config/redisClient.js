const redis = require("redis");
require("dotenv").config();

const client = redis.createClient({
  socket: {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT
  },
  password: process.env.REDIS_PASSWORD
});

client.on("error", (err) => {
  console.log("Redis Error:", err);
});

async function connectRedis() {
  await client.connect();
  console.log("Connected to Redis Cloud");
}

connectRedis();

module.exports = client;