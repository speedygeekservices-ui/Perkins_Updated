declare global { interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; } }

export function initAnalytics() {
  if (document.querySelector('script[data-ga-id]')) return;
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (!id || document.querySelector(`script[data-ga-id="${id}"]`)) return;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = (...args: unknown[]) => window.dataLayer?.push(args);
  window.gtag("js", new Date());
  window.gtag("config", id, { send_page_view: false, anonymize_ip: true });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  script.dataset.gaId = id;
  document.head.appendChild(script);
}

export function trackEvent(name: string, parameters: Record<string, string | number | boolean> = {}) {
  window.gtag?.("event", name, { page_path: window.location.pathname, ...parameters });
}

export function trackPageView() {
  window.gtag?.("event", "page_view", { page_title: document.title, page_location: window.location.href });
}
