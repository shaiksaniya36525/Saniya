interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  company_website?: string;
}

interface VercelRequest {
  method?: string;
  body?: ContactPayload | string;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  let body: ContactPayload = {};
  if (typeof req.body === 'string') {
    try {
      body = JSON.parse(req.body) as ContactPayload;
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON payload.' });
    }
  } else if (req.body && typeof req.body === 'object') {
    body = req.body;
  }

  if (body.company_website && body.company_website.trim() !== '') {
    return res.status(400).json({ ok: false, error: 'Invalid submission.' });
  }

  const name = (body.name || '').trim();
  const email = (body.email || '').trim();
  const subject = (body.subject || '').trim();
  const message = (body.message || '').trim();

  if (
    name.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    subject.length < 3 ||
    message.length < 10
  ) {
    return res.status(400).json({
      ok: false,
      error: 'Please complete all required fields with valid details.',
    });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'shaiksaniya36525@gmail.com';
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ||
    'Portfolio Contact <onboarding@resend.dev>';

  if (!apiKey) {
    return res.status(200).json({
      ok: false,
      configured: false,
      error: 'Mail service API key is not configured on the server.',
    });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        html: `
          <p><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr />
          <p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>
        `,
      }),
    });

    if (!response.ok) {
      return res.status(502).json({
        ok: false,
        error: 'Upstream mail provider could not deliver the message.',
      });
    }

    return res.status(200).json({ ok: true });
  } catch {
    return res.status(500).json({
      ok: false,
      error: 'Unexpected error while sending message.',
    });
  }
}
