import "reflect-metadata";
import { DataSource } from "typeorm";
import { Task } from "../entities/Task.js";
import { User } from "../entities/User.js";
import dotenv from "dotenv";
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: false, // switched off - use migrations for schema changes
  logging: false,
  entities: [Task, User],
  migrations: [path.join(__dirname, '../migrations/*.js')],
});
console.log("🔧 Data Source Configured:",process.env.DB_NAME)