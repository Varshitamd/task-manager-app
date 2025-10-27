// src/entities/User.js
import { EntitySchema } from "typeorm";

export const User = new EntitySchema({
  name: "User",
  tableName: "users",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    email: {
      type: "varchar",
      unique: true,
    },
    password: {
      type: "varchar",
    },
    roles: {
      type: "simple-array",  // ✅ Stores ["admin", "user"] as comma-separated string
      default: "user",       // ✅ FIXED: remove extra quotes
    },
  },
});
