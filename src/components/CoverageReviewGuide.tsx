import { Link } from "wouter";

type Guide = {
  title: string;
  intro: string;
  questions: { title: string; text: string }[];
  prepare: string;
  href: string;
  action: string;
  source?: { label: string; href: string };
};
const guides: Record<string, Guide> = {
  personal: {
    title: "What changed since you chose your coverage?",
    intro: "A move, a new driver or a change in how you use your home can be a useful reason to review your policies.",
    questions: [
      { title: "Moving into a rental or condo?", text: "Ask which belongings and parts of your home you need to insure yourself. A landlord's or association's policy serves a different purpose from your own coverage." },
      { title: "Could you replace your belongings?", text: "An inventory can help you discuss property limits. Ask how the policy values damaged items and whether jewelry or other valuables have separate limits." },
      { title: "Comparing two quotes?", text: "Put the limits, deductibles and exclusions side by side. A lower premium can come with different out-of-pocket costs after a loss." },
    ],
    prepare: "Bring your current policy summary, renewal date and a list of household changes. We can start with the questions you already have.",
    href: "/contact?topic=personal", action: "Review my household coverage",
    source: { label: "NAIC guide to understanding home and renters policies", href: "https://content.naic.org/article/consumer-insight-understanding-your-homeowners-or-renters-policy" },
  },
  business: {
    title: "Start with how your business works",
    intro: "Your work, customers and contracts help determine which coverage questions to ask first.",
    questions: [
      { title: "Customers visit your premises", text: "Review general liability for covered claims involving injury to others or damage to their property. Your own equipment and inventory raise separate property-coverage questions." },
      { title: "Your team drives for work", text: "Discuss who owns each vehicle, who drives it and how it is used. Tell us about rentals and employees using personal vehicles for business." },
      { title: "A client asks for proof of insurance", text: "Bring the insurance requirements from the contract. Ask whether the policy's limits and endorsements meet them; a certificate alone does not change coverage." },
    ],
    prepare: "Have a description of your operations, current policies, vehicle details and relevant contracts ready for your review.",
    href: "/contact?topic=business", action: "Talk through my business needs",
  },
  life: {
    title: "Choose a purpose before choosing a policy",
    intro: "Start with who relies on you and what support you want available. Then compare policy types and costs.",
    questions: [
      { title: "A need with an end date", text: "Ask how a term policy could fit a mortgage or years of family support, and what happens when the term ends." },
      { title: "A longer-term responsibility", text: "Ask how permanent coverage stays in force, which values are guaranteed and what ongoing premiums or charges may apply." },
      { title: "An existing policy", text: "Review the benefit, beneficiaries and remaining coverage period before making changes. Understand a replacement policy before giving up existing protection." },
    ],
    prepare: "Bring your current coverage amount, major obligations and intended beneficiaries. You do not need to know which product to ask for before contacting us.",
    href: "/contact?topic=life", action: "Discuss my life insurance goals",
    source: { label: "NAIC overview of life insurance types", href: "https://content.naic.org/article/consumer-insight-what-type-life-insurance-right-you" },
  },
  health: {
    title: "Look at how you will use the plan",
    intro: "For Marketplace health coverage, compare expected yearly costs as well as the monthly premium.",
    questions: [
      { title: "Your regular care", text: "List the doctors, prescriptions and services you want to check against a plan's network and coverage details." },
      { title: "Your share of the cost", text: "Review the deductible, copays, coinsurance and out-of-pocket maximum. A premium alone does not show what you may spend when receiving care." },
      { title: "Your reason for shopping", text: "Tell us whether you are exploring individual coverage, employer benefits or Medicare so we can start the right conversation." },
    ],
    prepare: "Have your current plan information, ZIP code and desired coverage date ready. Please avoid sending medical records through the general inquiry form.",
    href: "/contact?topic=health", action: "Discuss my health coverage questions",
    source: { label: "HealthCare.gov guide to total health plan costs", href: "https://www.healthcare.gov/choose-a-plan/your-total-costs/" },
  },
};

export function CoverageReviewGuide({ category }: { category: "personal" | "business" | "life" | "health" }) {
  const guide = guides[category];
  return <section className="bg-[#f8f5f1] py-12 md:py-16"><div className="container-padding mx-auto max-w-6xl">
    <h2 className="font-display text-3xl font-bold text-maroon md:text-4xl">{guide.title}</h2>
    <p className="mt-4 max-w-3xl leading-7 text-gray-600">{guide.intro}</p>
    <div className="mt-8 grid gap-6 md:grid-cols-3">{guide.questions.map(question => <article key={question.title} className="rounded-xl border border-gray-200 bg-white p-6"><h3 className="text-xl font-bold text-maroon">{question.title}</h3><p className="mt-3 leading-7 text-gray-600">{question.text}</p></article>)}</div>
    <div className="mt-8 border-t border-gray-300 pt-6"><h3 className="text-xl font-bold text-maroon">Before we talk</h3><p className="mt-3 max-w-3xl leading-7 text-gray-600">{guide.prepare}</p><Link href={guide.href} className="mt-5 inline-flex min-h-12 items-center rounded-md bg-maroon px-6 py-3 font-bold text-white">{guide.action}</Link></div>
    <p className="mt-6 text-sm leading-6 text-gray-500">These are starting points for a conversation. Coverage, eligibility and claim payments depend on the issued policy and insurer.</p>
    {guide.source && <p className="mt-3 text-sm"><a className="text-maroon underline" href={guide.source.href}>{guide.source.label}</a></p>}
  </div></section>;
}
