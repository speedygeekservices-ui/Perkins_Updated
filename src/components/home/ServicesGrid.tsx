import { Building2, Home, HeartPulse, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "Commercial Insurance",
    description: "Protect your business with comprehensive coverage tailored to your industry's specific risks and requirements.",
    icon: Building2,
    href: "/commercial",
    features: ["General Liability", "Workers Comp", "Property Coverage"]
  },
  {
    title: "Personal Insurance",
    description: "Secure what matters most with personalized policies for your home, auto, and personal assets.",
    icon: Home,
    href: "/personal",
    features: ["Auto & Home", "Renters Insurance", "Personal Liability"]
  },
  {
    title: "Medical Insurance",
    description: "Healthcare solutions for individuals, families, and businesses ensuring access to quality care.",
    icon: HeartPulse,
    href: "/medical",
    features: ["Group Health", "Individual Plans", "Dental & Vision"]
  }
];

export function ServicesGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {services.map((service, index) => (
        <Card 
          key={index} 
          className="group hover:shadow-xl transition-all duration-300 shadow-md overflow-hidden relative border-2 border-gray-400"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-maroon" />
          <CardHeader>
            <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mb-4 group-hover:bg-maroon transition-colors duration-300">
              <service.icon className="w-7 h-7 text-maroon group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-bold font-display text-gray-900 group-hover:text-maroon transition-colors">
              {service.title}
            </h3>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-6 leading-relaxed">
              {service.description}
            </p>
            <ul className="space-y-2 mb-2">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-center text-sm text-gray-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold mr-2" />
                  {feature}
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            {/* Placeholder for Wix Button */}
            <div className="w-full" data-wix-button-placeholder={`SERVICE_${service.title.toUpperCase().replace(/ /g, '_')}_BTN`}>
              <div className="h-10 w-full" />
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
