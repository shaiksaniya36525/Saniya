interface NetlifyEvent {
  httpMethod: string;
  body: string | null;
}

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  company_website?: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function jsonResponse(statusCode: number, data: unknown) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  };
}

export const handler = async (event: NetlifyEvent) => {
  if (event.httpMethod !== 'POST') {
    return jsonResponse(405, { ok: false, error: 'Method not allowed.' });
  }

  let body: ContactPayload = {};
  try {
    body = event.body ? (JSON.parse(event.body) as ContactPayload) : {};
  } catch {
    return jsonResponse(400, { ok: false, error: 'Invalid JSON payload.' });
  }

  if (body.company_website && body.company_website.trim() !== '') {
    return jsonResponse(400, { ok: false, error: 'Invalid submission.' });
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
    return jsonResponse(400, {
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
    return jsonResponse(200, {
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
      return jsonResponse(502, {
        ok: false,
        error: 'Upstream mail provider could not deliver the message.',
      });
    }

    return jsonResponse(200, { ok: true });
  } catch {
    return jsonResponse(500, {
      ok: false,
      error: 'Unexpected error while sending message.',
    });
  }
};
