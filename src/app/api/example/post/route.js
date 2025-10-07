// import redis from "../../lib/redis";
// import connectDB from "../../lib/mongodb";
// import User from "../../models/User";

// export default async function handler(req, res) {
//   if (req.method !== "POST") return res.status(405).end();

//   const { name, email } = req.body;

//   await connectDB();
//   const newUser = await User.create({ name, email });

//   // Invalidate cache
//   await redis.del("users_cache"); //user list update thyi gyi che toh pehla ni cache clear karvi padde

//   res.status(201).json({ user: newUser });
// }
