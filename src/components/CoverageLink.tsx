import { Link } from "wouter";

const detailPages: Record<string, string> = {
  "Auto Insurance": "/auto-insurance-tempe-az",
  "Homeowners": "/home-insurance-tempe-az",
  "General Liability": "/general-liability-insurance-tempe-az",
  "Commercial Auto": "/commercial-auto-insurance-tempe-az",
};

export function CoverageLink({ category, title }: { category: "personal" | "business" | "life" | "health"; title: string }) {
  const detail = detailPages[title];
  return <div className="mt-4 flex flex-col items-start gap-1">
    <Link href={`/contact?topic=${category}&service=${encodeURIComponent(title)}`} className="inline-flex min-h-11 items-center text-sm font-bold text-maroon underline underline-offset-4">Ask about {title.toLowerCase()}</Link>
    {detail && <Link href={detail} className="inline-flex min-h-11 items-center text-sm text-gray-600 underline underline-offset-4" aria-label={`Read the ${title.toLowerCase()} coverage guide`}>Read coverage guide</Link>}
  </div>;
}
