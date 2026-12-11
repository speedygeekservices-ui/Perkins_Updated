import { SectionHeading } from "@/components/ui/section-heading";

export function CarriersSection() {
  return (
    <section className="bg-white py-8 md:py-12">
      <div className="container-padding text-center">
        <SectionHeading title="Access to 50+ Insurance Markets" subtitle="More Options in One Place" />
        <p className="mx-auto max-w-2xl text-sm leading-6 text-gray-600 md:text-base">
          Carrier appointments and product availability vary by state and risk. We compare eligible options based on coverage, underwriting, service, and price—not price alone.
        </p>

      </div>
    </section>
  );
}
