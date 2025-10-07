// import redis from "../../lib/redis";
// import connectDB from "../../lib/mongodb";
// import User from "../../models/User";

// export default async function handler(req, res) {
//   const cacheKey = "users_cache";

//   // 1️⃣ Check Redis cache
//   const cachedData = await redis.get(cacheKey);
//   if (cachedData) {
//     return res.status(200).json({
//       source: "cache",
//       users: JSON.parse(cachedData),
//     });
//   }

//   // 2️⃣ Cache miss → fetch from MongoDB
//   await connectDB();
//   const users = await User.find().lean();

//   // 3️⃣ Store in Redis for 5 minutes
//   await redis.set(cacheKey, JSON.stringify(users), { ex: 60 * 5 });

//   res.status(200).json({
//     source: "database",
//     users,
//   });
// }
