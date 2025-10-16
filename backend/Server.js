import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();



import nodemailer from "nodemailer";
import { AppDataSource } from "./config/data-source.js"; // ✅ updated path
import taskRoutes from "./routes/tasks.js"; // ✅ make sure this is correct

// Rest of your server.js stays same




const app = express();
app.use(cors());
app.use(express.json());

// ✅ Email setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Expose mailer if needed
app.post("/send-email", async (req, res) => {
  const { to, subject, message } = req.body;

  if (!to || !subject || !message) {
    return res.status(400).json({ success: false, error: "Missing fields" });
  }

  try {
    await transporter.sendMail({
      from: `"Task Manager" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text: message,
    });
    console.log(`📧 Email sent to ${to}`);
    res.status(200).json({ success: true });
  } catch (err) {
    console.error("❌ Email error:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ✅ API routes
app.use("/api/tasks", taskRoutes);

// ✅ Root check
app.get("/", (req, res) => {
  res.send("✅ Task Manager Backend with PostgreSQL is running");
});

// ✅ DB init + server start
const PORT = process.env.PORT || 5000;
AppDataSource.initialize()
  .then(() => {
    console.log("📦 Connected to PostgreSQL via TypeORM");
    app.listen(PORT, () =>
      console.log(`🚀 Server running on port ${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ DB connection error:", err);
  });
