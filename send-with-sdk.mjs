import "dotenv/config";
import { SendKit } from "@sendkitdev/sdk";

const sendkit = new SendKit(process.env.SENDKIT_API_KEY);

const { data, error } = await sendkit.emails.send({
  from: "you@yourdomain.com",
  to: "recipient@example.com",
  subject: "Hello from SendKit SDK",
  html: "<h1>Hello!</h1><p>This email was sent using the <strong>SendKit Node.js SDK</strong>.</p>",
  text: "Hello! This email was sent using the SendKit Node.js SDK.",
});

if (error) {
  console.error("Failed to send email:", error.message);
  process.exit(1);
}

console.log("Email sent successfully! ID:", data.id);
