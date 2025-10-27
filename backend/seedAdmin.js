import bcrypt from "bcryptjs";
import { AppDataSource } from "./config/data-source.js";
import { User } from "./entities/User.js";

AppDataSource.initialize().then(async () => {
  const userRepo = AppDataSource.getRepository(User);

  const hashed = await bcrypt.hash("admin@navis.com", 10); // password = admin123
  const adminUser = userRepo.create({
    email: "admin@navis.com",
    password: hashed,
    roles: ['admin', 'user']
  });

  await userRepo.save(adminUser);
  console.log("✅ Admin user created successfully!");
  process.exit();
}).catch((err) => console.error("Error seeding admin:", err));
