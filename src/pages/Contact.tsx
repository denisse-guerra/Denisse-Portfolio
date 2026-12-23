import { useEffect, useRef, useState, type FormEvent } from 'react';
import { socialLinks } from '../config/socialLinks';
import { RECAPTCHA_SITE_KEY, getRecaptchaToken, loadRecaptcha } from '../lib/recaptcha';

// Messages go through Formspree (form xljnwvea, delivers to Denisse's inbox). VITE_FORMSPREE_ID can override it.
const FORMSPREE_ID = (import.meta.env.VITE_FORMSPREE_ID as string | undefined) || 'xljnwvea';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const Contact = () => {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!open) return;
    nameRef.current?.focus();
    // fetch Google's script only once the form is open
    loadRecaptcha()?.catch(() => undefined);
  }, [open]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const data = new FormData(form);
      const token = await getRecaptchaToken();
      // Formspree looks for this exact field name
      if (token) data.set('g-recaptcha-response', token);
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <main aria-labelledby="contact-heading" className="dm-section" style={{ minHeight: '80vh' }}>
      <div className="dm-wrap grid gap-16 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 id="contact-heading" className="dm-display" style={{ fontSize: 'clamp(3.2rem, 7vw, 6rem)', marginBottom: 28 }}>
            Let’s talk about your team.
          </h1>
          <div className="dm-lede space-y-5">
            <p>
              I’m looking for a full-time role in healthcare technology or government, in security engineering, AI
              engineering, or XR and simulation.
            </p>
            <p>I’m available starting January 2027, and open to remote roles or relocating anywhere in the US.</p>
          </div>

          {!open && status !== 'sent' && (
            <div style={{ marginTop: 40 }}>
              {FORMSPREE_ID ? (
                <button className="dm-btn dm-btn--act" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="contact-form">
                  Email me
                </button>
              ) : (
                <a className="dm-btn dm-btn--act" href={`mailto:${socialLinks.email}?subject=${encodeURIComponent('Role at your team')}`}>
                  Email me
                </a>
              )}
            </div>
          )}
        </div>

        <div>
          {status === 'sent' ? (
            <div role="status" className="dm-card">
              <p className="dm-h3">Message sent</p>
              <p>Thanks for reaching out. I’ll reply to the email you gave within two business days.</p>
            </div>
          ) : (
            open && (
              <form id="contact-form" onSubmit={onSubmit} className="dm-card" style={{ gap: 20 }}>
                <div className="dm-field">
                  <label htmlFor="name">Your name</label>
                  <input ref={nameRef} id="name" name="name" autoComplete="name" required />
                </div>
                <div className="dm-field">
                  <label htmlFor="email">Your work email</label>
                  <input id="email" name="email" type="email" autoComplete="email" required />
                </div>
                <div className="dm-field">
                  <label htmlFor="message">The role or project</label>
                  <textarea id="message" name="message" rows={6} required />
                </div>
                {status === 'error' && (
                  <p role="alert" style={{ color: 'var(--flamingo-ink)' }}>
                    The message didn’t go through. Check your connection and send it again, or write to {socialLinks.email}.
                  </p>
                )}
                <div>
                  <button type="submit" className="dm-btn dm-btn--act" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending…' : 'Send message'}
                  </button>
                </div>
                {RECAPTCHA_SITE_KEY && (
                  <p className="dm-meta" style={{ fontSize: '0.8rem' }}>
                    This form is protected by reCAPTCHA. Google’s{' '}
                    <a className="dm-link-explore" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>{' '}
                    and{' '}
                    <a className="dm-link-explore" href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Terms of Service</a>{' '}
                    apply.
                  </p>
                )}
              </form>
            )
          )}
        </div>
      </div>
    </main>
  );
};

export default Contact;
