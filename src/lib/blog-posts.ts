import { NEW_BLOG_POSTS } from "./new-blog-posts";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  category: string;
  readTime: string;
  published: string;
  updated: string;
  intro: string[];
  sections: BlogSection[];
  sources: { label: string; href: string }[];
  relatedHref: string;
  relatedLabel: string;
}

export const BLOG_POSTS: BlogPost[] = [
  ...NEW_BLOG_POSTS,
  {
    slug: "arizona-auto-insurance-renewal-checklist",
    title: "What Arizona Drivers Should Review Before Renewing Auto Insurance",
    description: "An Arizona auto insurance renewal checklist covering liability limits, UM/UIM, deductibles, vehicle use, drivers and policy comparisons.",
    excerpt: "A practical Tempe-first checklist for limits, deductibles, uninsured motorist coverage, and household changes before your next renewal.",
    category: "Auto Insurance",
    readTime: "7 minute read",
    published: "2026-08-23",
    updated: "2026-08-23",
    intro: [
      "An auto insurance renewal is a useful checkpoint—not simply a bill to pay. Vehicles, drivers, commutes, finances, and repair costs change, and a policy selected a year ago may no longer match your situation.",
      "Arizona requires drivers to demonstrate financial responsibility. Most drivers do that with liability insurance, but the legal minimum is a floor rather than a recommendation for every household. Use this checklist to prepare for a productive coverage review with a licensed insurance professional.",
    ],
    sections: [
      {
        heading: "1. Confirm every driver, vehicle, and address",
        paragraphs: ["Start with the declarations page. Verify names, dates of birth, license information, garaging address, annual mileage, vehicle identification numbers, lienholders, and how each vehicle is used. Tell your agent about a new teen driver, household member, commute, delivery work, rideshare activity, or business use; these details can affect eligibility and coverage."],
      },
      {
        heading: "2. Look beyond Arizona's minimum liability limits",
        paragraphs: ["Arizona DIFI lists minimum split liability limits of $25,000 for injury or death to one person, $50,000 for two or more people, and $15,000 for property damage. Liability coverage responds to covered injuries or damage you cause to others; it does not repair your own car.", "Consider the value of vehicles on the road, possible medical costs, your income, and assets you want to protect. Ask what higher limits would cost before assuming they are unaffordable."],
      },
      {
        heading: "3. Revisit uninsured and underinsured motorist coverage",
        paragraphs: ["Uninsured motorist coverage can protect you and your passengers for bodily injuries caused by a driver without liability insurance. Underinsured motorist coverage applies when an at-fault driver's liability coverage is insufficient for covered injuries. These coverages generally do not pay for damage to your vehicle; collision coverage may address covered vehicle damage."],
      },
      {
        heading: "4. Check physical-damage coverage and deductibles",
        paragraphs: ["Collision generally addresses covered damage from impact or rollover. Comprehensive generally covers specified non-collision events such as theft, vandalism, weather, or animal contact, subject to policy terms. Review each deductible and make sure you could comfortably pay it after a loss."],
        bullets: ["Compare the vehicle's current value with the cost of collision and comprehensive coverage.", "Ask whether glass coverage has a separate deductible.", "Confirm rental reimbursement limits and how long they may last.", "Review towing or roadside assistance to avoid paying twice through another membership."],
      },
      {
        heading: "5. Compare the policies line by line",
        paragraphs: ["Set each quote beside your renewal notice. Check that the drivers, vehicles and policy periods match, then compare the liability limits, deductibles and exclusions."],
      },
      {
        heading: "6. Make an apples-to-apples comparison",
        paragraphs: ["When collecting alternatives, request the same drivers, vehicles, limits, deductibles, and optional coverages. A lower quote may reflect less protection. Review cancellation terms and avoid ending the existing policy until replacement coverage is confirmed in writing."],
      },
      {
        heading: "Your renewal conversation",
        paragraphs: ["Bring your current declarations page, driver's licenses, vehicle details, approximate mileage, loan or lease information, and questions about recent household changes. The Perkins Agency can help Arizona drivers compare options and understand where policies differ."],
      },
    ],
    sources: [
      { label: "Arizona DIFI: Automobile Insurance", href: "https://difi.az.gov/consumer/automobile-insurance" },
      { label: "Arizona Department of Transportation: Mandatory Insurance", href: "https://azdot.gov/mvd/services/vehicle-services/insurance-information" },
    ],
    relatedHref: "/personal",
    relatedLabel: "Explore personal and auto insurance",
  },
  {
    slug: "arizona-home-insurance-weather-guide",
    title: "Home Insurance in Arizona: Heat, Monsoons, and Replacement Cost Basics",
    description: "Learn how Arizona homeowners can review dwelling limits, replacement cost, deductibles, monsoon damage, water losses, flood coverage, and home inventories.",
    excerpt: "How homeowners in Tempe, Mesa, Scottsdale, Chandler, and Gilbert can align dwelling limits and endorsements with local weather risk.",
    category: "Home Insurance",
    readTime: "8 minute read",
    published: "2026-08-23",
    updated: "2026-08-23",
    intro: [
      "Arizona homes face a distinctive mix of severe heat, monsoon wind and hail, plumbing losses, wildfire exposure in some communities, and localized flooding. A homeowners policy can be a strong financial safeguard, but only when its limits and terms match the home and household.",
      "Coverage varies by insurer and form. Read the policy and discuss uncertain language with a licensed professional before a loss occurs.",
    ],
    sections: [
      {
        heading: "Start with the dwelling limit—not the market price",
        paragraphs: ["Coverage A is generally intended to help rebuild the insured dwelling after a covered loss, subject to the policy. Rebuilding cost is not the same as purchase price, assessed value, land value, or mortgage balance. Labor, materials, debris removal, building access, and code requirements can all affect reconstruction cost."],
        bullets: ["Tell your agent about additions, renovations, solar equipment, upgraded finishes, pools, detached structures, or accessory buildings.", "Ask how the replacement-cost estimate was calculated and when it was last updated.", "Review whether extended or guaranteed replacement-cost options are offered and what conditions apply.", "Ask whether ordinance or law coverage is adequate for required code upgrades."],
      },
      {
        heading: "Replacement cost and actual cash value are different",
        paragraphs: ["Replacement-cost coverage generally values covered property using the cost to replace it with comparable property, subject to policy conditions and limits. Actual cash value commonly accounts for depreciation. The distinction may apply differently to the dwelling, personal property, or roof, so review the valuation language rather than relying on the policy's marketing name."],
      },
      {
        heading: "Understand monsoon, wind, hail, and water coverage",
        paragraphs: ["Arizona DIFI notes that monsoon storms can produce damaging high winds and hail. Whether a particular roof, exterior, or interior loss is covered depends on its cause and the policy's exclusions, deductibles, maintenance provisions, and settlement terms.", "Water losses require special attention. Sudden plumbing damage may be treated differently from long-term seepage, wear, neglected maintenance, sewer backup, or water entering at ground level. Ask specifically about water backup coverage and its limit."],
      },
      {
        heading: "Standard homeowners insurance generally excludes flood",
        paragraphs: ["Flood insurance is normally separate from homeowners insurance. FEMA explains that flood policies may be purchased through the National Flood Insurance Program or participating private insurers. A property does not need to sit beside a river to experience surface-water flooding, and waiting periods may apply, so review the risk before monsoon season."],
      },
      {
        heading: "Review deductibles and roof settlement terms",
        paragraphs: ["Some policies use one deductible for most losses and a different deductible for wind, hail, or another peril. A percentage deductible can produce a much larger out-of-pocket amount than a flat-dollar deductible. Also check whether roof losses settle at replacement cost or actual cash value and whether roof age or condition changes coverage."],
      },
      {
        heading: "Inventory belongings and check special limits",
        paragraphs: ["Create a room-by-room home inventory with photos, model numbers, receipts, and approximate purchase dates. Store a copy securely away from the property. Jewelry, firearms, collectibles, art, business property, and certain electronics may have special limits; scheduled coverage or endorsements may be available."],
      },
      {
        heading: "An annual Arizona home review",
        paragraphs: ["Check dwelling and personal-property limits, additional living expense coverage, liability limits, deductibles, roof terms, water backup, flood options, and recent improvements. The Perkins Agency can help homeowners in Tempe and across the Phoenix area compare the details—not just the premium."],
      },
    ],
    sources: [
      { label: "Arizona DIFI: Homeowners Insurance FAQs", href: "https://difi.az.gov/homeowners-insurance-frequently-asked-questions" },
      { label: "FEMA: Flood Insurance", href: "https://www.fema.gov/flood-insurance" },
      { label: "Ready.gov: Make a Plan for Severe Weather", href: "https://www.ready.gov/severe-weather" },
    ],
    relatedHref: "/personal",
    relatedLabel: "Explore homeowners insurance",
  },
  {
    slug: "arizona-business-insurance-core-policies",
    title: "Business Insurance in Arizona: Core Policies for Small Teams",
    description: "An Arizona small-business insurance guide to general liability, property, workers' compensation, commercial auto, cyber, professional liability, and continuity planning.",
    excerpt: "General liability, property, workers' compensation, commercial auto, and other coverage basics for Arizona business owners planning for growth.",
    category: "Business Insurance",
    readTime: "9 minute read",
    published: "2026-08-23",
    updated: "2026-08-23",
    intro: [
      "A small business can face a costly claim long before it feels large enough to need a formal risk program. A customer injury, stolen equipment, vehicle crash, cyber incident, or employee injury can interrupt cash flow and operations.",
      "There is no universal business-insurance package. The right mix depends on your operations, contracts, payroll, property, vehicles, customers, professional duties, and appetite for risk. These are the core conversations Arizona owners should have with a licensed insurance professional.",
    ],
    sections: [
      {
        heading: "General liability",
        paragraphs: ["Commercial general liability commonly addresses certain third-party bodily injury, property damage, and personal or advertising injury claims, subject to exclusions and limits. It may also provide a legal defense for covered claims. It generally does not replace professional liability, workers' compensation, commercial auto, or cyber coverage."],
        bullets: ["Review the per-occurrence and aggregate limits.", "Disclose products, completed operations, subcontracting, events, and work away from your premises.", "Check contracts for additional-insured, waiver, or primary-and-noncontributory requirements.", "Confirm whether your policy can satisfy landlord or client certificate requirements."],
      },
      {
        heading: "Commercial property and business income",
        paragraphs: ["Commercial property insurance may cover owned buildings, furniture, inventory, equipment, and other listed property against covered causes of loss. Check valuation terms, deductibles, sublimits, and whether property taken off-site is included.", "Business-income coverage may help replace covered lost income and continuing expenses when operations are interrupted by covered physical damage. Discuss the waiting period, restoration period, payroll treatment, dependent-property exposure, and extra-expense needs."],
      },
      {
        heading: "Workers' compensation",
        paragraphs: ["The Industrial Commission of Arizona states that employers generally must maintain workers' compensation coverage for employees, with statutory exceptions. Coverage can provide benefits for qualifying work-related injuries or illnesses. Worker classification, payroll, officer status, subcontractors, and multi-state work can complicate the analysis, so confirm how applicable law treats each working relationship."],
      },
      {
        heading: "Commercial auto and hired/non-owned auto",
        paragraphs: ["Personal auto policies may exclude or limit business use. A commercial auto policy can address vehicles owned by the business. If employees use personal vehicles for errands, or the business rents or borrows vehicles, ask about hired and non-owned auto liability. Delivery, hauling, transporting people, and specialized equipment require accurate disclosure."],
      },
      {
        heading: "Professional liability, cyber, and employment practices",
        paragraphs: ["Professional liability can address certain claims alleging errors, omissions, or failure in professional services. Cyber coverage may respond to specified privacy, security, restoration, notification, business interruption, or cybercrime events. Employment practices liability may address certain allegations involving hiring, termination, discrimination, harassment, or retaliation. Terms vary significantly, and some policies are claims-made, making reporting dates and continuity especially important."],
      },
      {
        heading: "Umbrella and excess liability",
        paragraphs: ["Commercial umbrella or excess coverage may provide additional limits over scheduled underlying policies. Confirm which policies are actually covered, required underlying limits, exclusions, and whether the form follows the underlying coverage."],
      },
      {
        heading: "Build a better insurance submission",
        paragraphs: ["Clear information helps an agent approach suitable markets and reduces surprises during underwriting."],
        bullets: ["Summarize operations, locations, years in business, ownership, revenue, payroll, and employee count.", "List vehicles, drivers, equipment, inventory, and building information.", "Provide contracts, leases, licenses, safety procedures, and prior coverage details.", "Explain claims and corrective measures rather than omitting them.", "Update the agent before adding services, locations, staff, vehicles, or work in another state."],
      },
      {
        heading: "Turn insurance into a continuity plan",
        paragraphs: ["Insurance works best alongside prevention and recovery planning. Identify essential vendors, data backups, emergency contacts, alternate work locations, and the cash needs of a prolonged interruption. The Perkins Agency helps Arizona businesses organize their exposures and compare coverage options as they grow."],
      },
    ],
    sources: [
      { label: "Industrial Commission of Arizona: Employers", href: "https://www.azica.gov/employers" },
      { label: "Industrial Commission of Arizona: Workers' Compensation FAQ", href: "https://www.azica.gov/sites/default/files/media/Claims_FAQs_WorkersCompensation.pdf" },
      { label: "U.S. Small Business Administration: Get Business Insurance", href: "https://www.sba.gov/business-guide/launch-your-business/get-business-insurance" },
    ],
    relatedHref: "/commercial",
    relatedLabel: "Explore commercial insurance",
  },
];

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
