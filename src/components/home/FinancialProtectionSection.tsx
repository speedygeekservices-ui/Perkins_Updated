import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Heart, Home, TrendingUp, Umbrella } from "lucide-react";
import { ResponsiveDisclosure } from "@/components/ui/responsive-disclosure";

const products = [
  {
    title: "Term Life Insurance",
    description: "Affordable protection for a set period. Perfect for families and income replacement.",
    icon: Heart,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-400",
  },
  {
    title: "Permanent Life Insurance",
    description: "Lifelong coverage with cash value growth. Build wealth while protecting your family.",
    icon: TrendingUp,
    color: "text-gold",
    bgColor: "bg-yellow-50",
    borderColor: "border-gold",
  },
  {
    title: "Indexed Universal Life (IUL)",
    description: "Variable coverage with market-indexed growth potential. Flexibility and upside.",
    icon: TrendingUp,
    color: "text-maroon",
    bgColor: "bg-red-50",
    borderColor: "border-maroon",
  },
  {
    title: "Mortgage Protection",
    description: "Ensure your home stays in the family. Cover your mortgage if something happens.",
    icon: Home,
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-400",
  },
];

export function FinancialProtectionSection() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-padding">
        <SectionHeading
          title="Financial Protection"
          subtitle="Secure Your Family's Future"
        />
        <p className="mx-auto mb-7 max-w-2xl text-center text-sm leading-6 text-gray-600 md:mb-12 md:text-base">
          Life insurance and financial protection products designed to give you peace of mind.
          We help you find the right coverage for your family's unique needs.
        </p>

        <div className="mobile-card-rail mobile-accordion-group grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <ResponsiveDisclosure key={product.title} title={product.title}><Card
                className={`border-t-4 ${product.borderColor} hover:shadow-lg transition-all cursor-pointer group`}
              >
                <div className={`p-6 ${product.bgColor}`}>
                  <Icon className={`${product.color} w-8 h-8 mb-4`} />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {product.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </Card></ResponsiveDisclosure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
