import { useEffect, useRef, useState } from "react";
import { useSearch } from "wouter";
import { useSubmitContact } from "@/hooks/use-contact";
import { TurnstileField } from "./TurnstileField";
import { trackEvent } from "@/lib/analytics";
import { SITE } from "@/lib/site";
import { CheckCircle, Loader2 } from "lucide-react";

export const COVERAGE_OPTIONS = ["Auto", "Home", "Home & Auto", "Business", "Life", "Health & Benefits", "Other / Not sure"];
export function ContactForm({ embedded = false, initialCoverage = "" }: { embedded?: boolean; initialCoverage?: string }) {
  const mutation = useSubmitContact();
  const search = useSearch();
  const [coverage, setCoverage] = useState(initialCoverage);
  const [submitted, setSubmitted] = useState(false);
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [method, setMethod] = useState("Email");
  const [error, setError] = useState("");
  const started = useRef(false);
  useEffect(() => {
    const topic = new URLSearchParams(search).get("topic");
    const preset: Record<string,string> = { business: "Business", life: "Life", health: "Health & Benefits", personal: "Other / Not sure" };
    setCoverage(initialCoverage || preset[topic || ""] || "");
  }, [initialCoverage, search]);
  const inputClass = "mt-2 min-h-12 w-full rounded-lg border border-gray-300 bg-white px-3 text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-maroon";
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    const values = new FormData(event.currentTarget);
    setError("");
    try {
      await mutation.mutateAsync({ name: String(values.get("name")), email: String(values.get("email")), phone: String(values.get("phone") || ""), subject: `${coverage} insurance inquiry`, message: `Coverage: ${coverage}\nZIP code: ${values.get("zip")}\nPreferred contact: ${method}\n${values.get("details") || "Please contact me to discuss insurance options."}`, turnstileToken: token });
      trackEvent("generate_lead", { form_name: "insurance_inquiry", insurance_type: coverage, contact_method: method });
      setSubmitted(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to send your request. Please try again or call us.");
      trackEvent("inquiry_form_error", { form_name: "insurance_inquiry" });
    } finally { setToken(""); setAttempt(value => value + 1); }
  }
  if (submitted) return <div role="status" aria-live="polite" className="rounded-2xl border border-green-200 bg-green-50 p-6"><CheckCircle className="mb-3 h-8 w-8 text-green-700" /><h3 className="text-2xl font-bold text-gray-900">Your request is received</h3><p className="mt-3 leading-7 text-gray-700">The Perkins Agency team will review your {coverage.toLowerCase()} inquiry and contact you by {method.toLowerCase()}. We may ask for more details to prepare coverage options.</p><p className="mt-3 leading-7 text-gray-700">Need to speak with us sooner? Call <a className="font-bold text-maroon underline" href={SITE.phoneHref}>{SITE.phoneDisplay}</a> during office hours: Monday–Thursday, 9 AM–5 PM; Friday, 9 AM–4 PM.</p><button onClick={() => { setSubmitted(false); started.current = false; }} className="mt-5 min-h-11 font-bold text-maroon underline">Start another inquiry</button></div>;
  return <div className={embedded ? "bg-white" : "rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-8"}>
    <h3 className="font-display text-2xl font-bold text-gray-900 md:text-3xl">Let’s find the right coverage</h3>
    <p className="mt-3 mb-5 leading-7 text-gray-600">Tell us what you need. Our Tempe team will follow up to discuss your options. This starts a conversation; it does not provide an instant price or purchase coverage.</p>
    <form onSubmit={submit} onFocus={() => { if (!started.current) { started.current = true; trackEvent("inquiry_form_started", { form_name: "insurance_inquiry" }); } }} className="space-y-5">
      <label className="block font-semibold text-gray-800">Coverage type (required)<select required value={coverage} onChange={e => setCoverage(e.target.value)} className={inputClass}><option value="">Choose coverage</option>{COVERAGE_OPTIONS.map(value => <option key={value}>{value}</option>)}</select></label>
      <div className="grid gap-5 sm:grid-cols-2"><label className="block font-semibold text-gray-800">Full name (required)<input name="name" required maxLength={120} autoComplete="name" className={inputClass} /></label><label className="block font-semibold text-gray-800">ZIP code (required)<input name="zip" required pattern="[0-9]{5}(-[0-9]{4})?" inputMode="numeric" autoComplete="postal-code" maxLength={10} className={inputClass} /></label></div>
      <label className="block font-semibold text-gray-800">Email (required)<input name="email" type="email" required maxLength={254} autoComplete="email" className={inputClass} /></label>
      <label className="block font-semibold text-gray-800">How should we contact you?<select value={method} onChange={e => setMethod(e.target.value)} className={inputClass}><option>Email</option><option>Phone</option></select></label>
      <label className="block font-semibold text-gray-800">Phone ({method === "Phone" ? "required" : "optional"})<input name="phone" type="tel" required={method === "Phone"} autoComplete="tel" maxLength={30} className={inputClass} /></label>
      <label className="block font-semibold text-gray-800">Anything you’d like us to know? (optional)<textarea name="details" maxLength={4000} rows={3} className={`${inputClass} py-3 font-normal`} /></label>
      <p className="text-sm leading-6 text-gray-600">By submitting, you ask The Perkins Agency to contact you about this inquiry. This does not bind or change insurance coverage. Please leave out Social Security numbers, identification numbers, and medical details.</p>
      <TurnstileField key={attempt} onToken={setToken} />
      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-800">{error} You can also <a href={SITE.phoneHref} className="underline">call {SITE.phoneDisplay}</a>.</p>}
      <button type="submit" disabled={mutation.isPending} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-maroon px-5 font-bold text-white disabled:opacity-60">{mutation.isPending ? <><Loader2 className="h-5 w-5 animate-spin" />Sending request…</> : "Request my insurance options"}</button>
      <p className="text-sm leading-6 text-gray-600">Prefer a conversation? <a href={SITE.phoneHref} className="font-bold text-maroon underline">Call {SITE.phoneDisplay}</a>. Mon–Thu 9 AM–5 PM; Fri 9 AM–4 PM.</p>
    </form>
  </div>;
}
