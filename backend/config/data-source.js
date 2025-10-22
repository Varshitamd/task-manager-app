import "reflect-metadata";
import { DataSource } from "typeorm";
import { Task } from "../entities/Task.js";
import { User } from "../entities/User.js"; // ✅ NEW LINE
import dotenv from "dotenv";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  synchronize: true, // auto-creates tables
  logging: false,
  entities: [Task, User], // ✅ ADDED User ENTITY
});
