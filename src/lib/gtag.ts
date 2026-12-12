declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const RAW_TAG_ID = (import.meta.env.VITE_GOOGLE_TAG_ID ?? '').trim();

function isValidGoogleTagId(id: string): boolean {
  if (!id || /X{4,}/i.test(id)) return false;
  return /^(G|AW|GT)-[A-Z0-9]+$/i.test(id);
}

export function initGoogleTag(): void {
  if (typeof window === 'undefined' || !isValidGoogleTagId(RAW_TAG_ID)) {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }

  const scriptSrc = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(RAW_TAG_ID)}`;
  if (!document.querySelector(`script[src="${scriptSrc}"]`)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = scriptSrc;
    document.head.appendChild(script);
  }

  window.gtag('js', new Date());
  window.gtag('config', RAW_TAG_ID);
}

export function trackSpaEvent(
  eventName: string,
  params?: Record<string, string | number>,
): void {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params ?? {});
  }
}
