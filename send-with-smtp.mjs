import "dotenv/config";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.sendkit.dev",
  port: 587,
  secure: false,
  auth: {
    user: "sendkit",
    pass: process.env.SENDKIT_API_KEY,
  },
});

const info = await transporter.sendMail({
  from: "you@yourdomain.com",
  to: "recipient@example.com",
  subject: "Hello from SendKit SMTP",
  html: "<h1>Hello!</h1><p>This email was sent using <strong>SendKit SMTP</strong> with Nodemailer.</p>",
  text: "Hello! This email was sent using SendKit SMTP with Nodemailer.",
});

console.log("Email sent successfully! Message ID:", info.messageId);
