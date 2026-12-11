export function openQuoteModal() {
  window.dispatchEvent(new CustomEvent("open-quote-modal"));
}
