import "reflect-metadata";
import { DataSource } from "typeorm";
import { Task } from "../entities/Task.js";  // ✅ FIXED PATH
import dotenv from "dotenv";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  synchronize: true, // auto-creates tables
  logging: false,
  entities: [Task],
});
