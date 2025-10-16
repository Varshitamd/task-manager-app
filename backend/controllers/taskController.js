import { transporter } from "../config/mailer.js";

export const assignTask = async (req, res) => {
  const { toEmail, title, description, deadline } = req.body;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: toEmail,
    subject: `New Task Assigned: ${title}`,
    text: `Task: ${title}\nDescription: ${description}\nDeadline: ${deadline}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: "Task assigned via email!" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
