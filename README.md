# SendKit Node.js Example

This repository shows how to send emails with [SendKit](https://sendkit.dev) using Node.js — both via the **SDK** and via **SMTP**.

## Prerequisites

- Node.js 20+
- A [SendKit](https://sendkit.dev) account with a verified domain
- An API key from the [SendKit dashboard](https://app.sendkit.dev/api-keys)

## Getting Started

Clone the repository and install dependencies:

```bash
git clone https://github.com/sendkitdev/sendkit-node-example.git
cd sendkit-node-example
npm install
```

Create a `.env` file with your API key:

```bash
cp .env.example .env
```

```
SENDKIT_API_KEY=sk_your_api_key_here
```

Then update the `from` and `to` addresses in the example files to match your verified domain and recipient.

## Examples

### Sending with the SDK

Uses the official [`@sendkitdev/sdk`](https://www.npmjs.com/package/@sendkitdev/sdk) package.

```bash
npm run send:sdk
```

```js
import { SendKit } from "@sendkitdev/sdk";

const sendkit = new SendKit(process.env.SENDKIT_API_KEY);

const { data, error } = await sendkit.emails.send({
  from: "you@yourdomain.com",
  to: "recipient@example.com",
  subject: "Hello from SendKit",
  html: "<h1>Hello!</h1><p>Sent with the SendKit SDK.</p>",
});
```

### Sending with SMTP

Uses [Nodemailer](https://nodemailer.com) with SendKit's SMTP server.

```bash
npm run send:smtp
```

```js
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

await transporter.sendMail({
  from: "you@yourdomain.com",
  to: "recipient@example.com",
  subject: "Hello from SendKit",
  html: "<h1>Hello!</h1><p>Sent with SendKit SMTP.</p>",
});
```

#### SMTP Settings

| Setting  | Value              |
| -------- | ------------------ |
| Host     | `smtp.sendkit.dev` |
| Port     | `587` (STARTTLS)   |
| Username | `sendkit`          |
| Password | Your API key       |

Also available: port `465` (SSL) and `2587` (STARTTLS).

## Documentation

- [SendKit Documentation](https://sendkit.dev/docs)
- [Node.js SDK Reference](https://sendkit.dev/docs/sdks/node)
- [SMTP Guide](https://sendkit.dev/docs/knowledge-base/smtp)

## License

MIT
