import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { copyText } from '@/utils/share';
import { cn } from '@/utils/cn';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  company_website: string; // Honeypot
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface ContactFormProps {
  onNotify: (msg: string) => void;
}

const MAX_MESSAGE_LENGTH = 1000;

function validateField(name: keyof FormValues, value: string): string {
  const trimmed = value.trim();
  switch (name) {
    case 'name':
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Name should be at least 2 characters.';
      return '';
    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return 'Please enter a valid email address.';
      }
      return '';
    case 'subject':
      if (!trimmed) return 'Please include a short subject.';
      if (trimmed.length < 3) return 'Subject should be at least 3 characters.';
      return '';
    case 'message':
      if (!trimmed) return 'Please enter a message.';
      if (trimmed.length < 10) {
        return 'Message should be at least 10 characters.';
      }
      if (value.length > MAX_MESSAGE_LENGTH) {
        return `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
      }
      return '';
    default:
      return '';
  }
}

export function ContactForm({ onNotify }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
    company_website: '',
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'sent' | 'fallback' | 'error'
  >('idle');
  const [statusNote, setStatusNote] = useState<string>('');

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const msg = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: msg || undefined }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const msg = validateField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: msg || undefined }));
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      values.subject.trim() || `Portfolio Inquiry from ${values.name.trim()}`,
    );
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
    );
    return `mailto:${portfolioData.brand.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyDraft = async () => {
    const formatted = `To: ${portfolioData.brand.email}\nSubject: ${values.subject.trim()}\nFrom: ${values.name.trim()} (${values.email.trim()})\n\n${values.message.trim()}`;
    const ok = await copyText(formatted);
    onNotify(ok ? 'Message draft copied to clipboard.' : 'Could not copy draft.');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Spam trap check
    if (values.company_website.trim() !== '') {
      return;
    }

    const nextErrors: FormErrors = {};
    (['name', 'email', 'subject', 'message'] as const).forEach((field) => {
      const err = validateField(field, values[field]);
      if (err) nextErrors[field] = err;
    });

    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const endpoint =
      import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || '/api/contact';

    setStatus('submitting');
    setStatusNote('');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          company_website: values.company_website,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const payload = contentType.includes('application/json')
        ? ((await response.json()) as {
            ok?: boolean;
            configured?: boolean;
            error?: string;
          })
        : null;

      if (response.ok && payload?.ok) {
        setStatus('sent');
        setStatusNote(
          'Your message was delivered successfully. Thank you for reaching out.',
        );
        setValues({
          name: '',
          email: '',
          subject: '',
          message: '',
          company_website: '',
        });
        setTouched({});
        return;
      }

      // Endpoint unreachable or server mail service not configured yet -> honest email fallback
      if (
        response.status === 404 ||
        response.status === 501 ||
        payload?.configured === false
      ) {
        setStatus('fallback');
        setStatusNote(
          'Automated mail delivery is not configured on this preview host. Use your email app below to send this pre-filled message directly.',
        );
        return;
      }

      setStatus('error');
      setStatusNote(
        payload?.error ||
          'Unable to send right now. Please try direct email below.',
      );
    } catch {
      setStatus('fallback');
      setStatusNote(
        'Could not reach the mail service endpoint. Send directly using your email app or copy your message below.',
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="editorial-card rounded-[2rem] p-6 sm:p-8 space-y-5"
    >
      {/* Honeypot spam protection field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Website</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.company_website}
          onChange={(e) => handleChange('company_website', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-mono uppercase tracking-[0.14em] text-textSecondary mb-2"
          >
            Full Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => handleChange('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'error-name' : undefined}
            placeholder="Your full name"
            className={cn(
              'min-h-[46px] w-full rounded-2xl border bg-bgSecondary/45 px-4 py-2.5 text-sm text-textPrimary placeholder:text-textSecondary/70 transition-colors focus:bg-bgSurface focus:outline-none',
              errors.name
                ? 'border-red-500/80'
                : 'border-borderSubtle focus:border-royalPlum',
            )}
          />
          {errors.name && (
            <p id="error-name" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-mono uppercase tracking-[0.14em] text-textSecondary mb-2"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            placeholder="you@company.com"
            className={cn(
              'min-h-[46px] w-full rounded-2xl border bg-bgSecondary/45 px-4 py-2.5 text-sm text-textPrimary placeholder:text-textSecondary/70 transition-colors focus:bg-bgSurface focus:outline-none',
              errors.email
                ? 'border-red-500/80'
                : 'border-borderSubtle focus:border-royalPlum',
            )}
          />
          {errors.email && (
            <p id="error-email" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-xs font-mono uppercase tracking-[0.14em] text-textSecondary mb-2"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={values.subject}
          onChange={(e) => handleChange('subject', e.target.value)}
          onBlur={() => handleBlur('subject')}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'error-subject' : undefined}
          placeholder="Internship opportunity, collaboration, or inquiry"
          className={cn(
            'min-h-[46px] w-full rounded-2xl border bg-bgSecondary/45 px-4 py-2.5 text-sm text-textPrimary placeholder:text-textSecondary/70 transition-colors focus:bg-bgSurface focus:outline-none',
            errors.subject
              ? 'border-red-500/80'
              : 'border-borderSubtle focus:border-royalPlum',
          )}
        />
        {errors.subject && (
          <p id="error-subject" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <label
            htmlFor="contact-message"
            className="block text-xs font-mono uppercase tracking-[0.14em] text-textSecondary"
          >
            Message
          </label>
          <span
            className={cn(
              'font-mono text-[11px]',
              values.message.length > MAX_MESSAGE_LENGTH
                ? 'text-red-600 dark:text-red-400'
                : 'text-textSecondary',
            )}
          >
            {values.message.length} / {MAX_MESSAGE_LENGTH}
          </span>
        </div>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          maxLength={MAX_MESSAGE_LENGTH + 50}
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          onBlur={() => handleBlur('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'error-message' : undefined}
          placeholder="Tell me about the role, project idea, or how we could collaborate..."
          className={cn(
            'w-full rounded-2xl border bg-bgSecondary/45 px-4 py-3 text-sm text-textPrimary placeholder:text-textSecondary/70 transition-colors focus:bg-bgSurface focus:outline-none resize-y',
            errors.message
              ? 'border-red-500/80'
              : 'border-borderSubtle focus:border-royalPlum',
          )}
        />
        {errors.message && (
          <p id="error-message" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
            {errors.message}
          </p>
        )}
      </div>

      {/* Feedback Panels */}
      {status === 'sent' && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-textPrimary"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span>{statusNote}</span>
        </div>
      )}

      {(status === 'fallback' || status === 'error') && (
        <div
          role="status"
          className="space-y-3 rounded-2xl border border-champagneGold/60 bg-[var(--badge-gold-bg)] p-4 text-sm text-textPrimary"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-royalPlum" />
            <span>{statusNote}</span>
          </div>
          <div className="flex flex-wrap gap-2 pl-7">
            <a
              href={buildMailtoHref()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-royalPlum px-4 text-xs font-semibold text-white dark:text-[#17121F]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Open Email App</span>
            </a>
            <button
              type="button"
              onClick={handleCopyDraft}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-borderSubtle bg-bgSurface px-4 text-xs font-medium text-textPrimary"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>Copy Draft</span>
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-royalPlum px-6 py-3 text-sm font-semibold tracking-wide text-white dark:text-[#17121F] shadow-soft transition-opacity hover:opacity-92 disabled:opacity-60"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Send Message</span>
            </>
          )}
        </button>

        <a
          href={`mailto:${portfolioData.brand.email}`}
          className="link-underline text-xs font-mono text-textSecondary hover:text-royalPlum"
        >
          Or email directly →
        </a>
      </div>
    </form>
  );
}
