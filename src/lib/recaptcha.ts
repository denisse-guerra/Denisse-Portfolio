// reCAPTCHA v3 for the contact form. Invisible: no checkbox, Google scores the
// visit and Formspree verifies the token with the secret key saved in the
// Formspree form settings. The site key is public by design.
// Site key for denisse-guerra.github.io (VITE_RECAPTCHA_SITE_KEY can override it).
export const RECAPTCHA_SITE_KEY = (import.meta.env.VITE_RECAPTCHA_SITE_KEY as string | undefined) || '6Lf9AU8uAAAAAPOpKnncRELf4M4OIrvxzpY4Dbvo';

type Grecaptcha = {
  ready: (cb: () => void) => void;
  execute: (siteKey: string, opts: { action: string }) => Promise<string>;
};

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
  }
}

let loading: Promise<Grecaptcha> | null = null;

export function loadRecaptcha(): Promise<Grecaptcha> | null {
  if (!RECAPTCHA_SITE_KEY) return null;
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(RECAPTCHA_SITE_KEY)}`;
    script.async = true;
    script.onload = () => window.grecaptcha?.ready(() => resolve(window.grecaptcha as Grecaptcha));
    script.onerror = () => {
      loading = null;
      reject(new Error('reCAPTCHA failed to load'));
    };
    document.head.appendChild(script);
  });
  return loading;
}

/** Returns a fresh token for one submission, or null when reCAPTCHA isn't configured. */
export async function getRecaptchaToken(action = 'contact'): Promise<string | null> {
  const ready = loadRecaptcha();
  if (!ready) return null;
  const g = await ready;
  return g.execute(RECAPTCHA_SITE_KEY, { action });
}
