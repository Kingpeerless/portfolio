import dotenv from 'dotenv';
import express from 'express';
import type {Request, Response} from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.replace(/[\r\n\0]+/g, ' ').trim().slice(0, maxLength);
}

function sanitizeMessage(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.replace(/\0/g, '').trim().slice(0, maxLength);
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({limit: '32kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    const emailConfigured = Boolean(
      process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL,
    );
    const webhookConfigured = Boolean(process.env.CONTACT_WEBHOOK_URL);
    res.json({
      status: 'ok',
      deliveryConfigured: emailConfigured || webhookConfigured,
    });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = (req.body || {}) as ContactPayload;
    const name = sanitizeText(body.name, 100);
    const email = sanitizeText(body.email, 160);
    const subject = sanitizeText(body.subject, 160);
    const message = sanitizeMessage(body.message, 3000);

    const fieldErrors: Record<string, string> = {};
    if (name.length < 2) {
      fieldErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (subject.length < 3) {
      fieldErrors.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (message.length < 10) {
      fieldErrors.message = 'Please share a bit more detail (at least 10 characters).';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Validation failed. Please review the highlighted fields.',
        fieldErrors,
      });
      return;
    }

    const resendKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio <onboarding@resend.dev>';
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

    if (resendKey && toEmail) {
      try {
        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [toEmail],
            reply_to: email,
            subject: `[Stephencreates Portfolio] ${subject}`,
            text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
          }),
        });

        if (!response.ok) {
          const detail = await response.text();
          console.error('Resend API failure:', response.status, detail);
          res.status(502).json({
            ok: false,
            error:
              'Email provider returned an error while dispatching your message. Please use direct email below.',
          });
          return;
        }

        res.status(200).json({
          ok: true,
          delivered: true,
          mode: 'email',
          message: 'Your message has been delivered. Thank you for reaching out.',
        });
        return;
      } catch (err) {
        console.error('Resend dispatch error:', err);
        res.status(502).json({
          ok: false,
          error:
            'Could not reach the email delivery service. Please try again or use direct email.',
        });
        return;
      }
    }

    if (webhookUrl) {
      try {
        const response = await fetch(webhookUrl, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            name,
            email,
            subject,
            message,
            submittedAt: new Date().toISOString(),
            source: 'stephencreates-portfolio',
          }),
        });

        if (!response.ok) {
          res.status(502).json({
            ok: false,
            error:
              'Configured webhook rejected the submission. Please use direct email below.',
          });
          return;
        }

        res.status(200).json({
          ok: true,
          delivered: true,
          mode: 'webhook',
          message: 'Your inquiry has been forwarded. Thank you for connecting.',
        });
        return;
      } catch (err) {
        console.error('Webhook dispatch error:', err);
        res.status(502).json({
          ok: false,
          error:
            'Unable to connect to the configured webhook. Please use direct email below.',
        });
        return;
      }
    }

    // Honest integration boundary: no invented credentials or fake delivery claim.
    res.status(202).json({
      ok: true,
      delivered: false,
      mode: 'awaiting_transport',
      message:
        'Your inquiry passed validation, and the backend route is active—but live email transport is not configured on this server yet. Use the direct email or copy-draft options below so your message reaches Stephen directly.',
      draft: {
        name,
        email,
        subject,
        message,
      },
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
