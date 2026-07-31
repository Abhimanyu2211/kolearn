import { Link } from "wouter";
import { ArrowRight, Factory, ShoppingCart, Heart, GraduationCap, HardHat, Briefcase, UtensilsCrossed, Truck, Gem } from "lucide-react";

const industries = [
  { name: "Manufacturing", href: "/industries/manufacturing", icon: Factory },
  { name: "Retail & E-commerce", href: "/industries/retail", icon: ShoppingCart },
  { name: "Healthcare", href: "/industries/healthcare", icon: Heart },
  { name: "Education", href: "/industries/education", icon: GraduationCap },
  { name: "Construction", href: "/industries/construction", icon: HardHat },
  { name: "Professional Services", href: "/industries/services", icon: Briefcase },
  { name: "Food & Beverage", href: "/industries/food", icon: UtensilsCrossed },
  { name: "Distribution & Logistics", href: "/industries/distribution", icon: Truck },
  { name: "Jewellery Mfg & Trading", href: "/industries/jewellery", icon: Gem },
];

interface ExploreIndustriesProps {
  currentIndustry: string;
}

export default function ExploreIndustries({ currentIndustry }: ExploreIndustriesProps) {
  const otherIndustries = industries.filter(i => i.href !== currentIndustry);

  return (
    <section className="py-16 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-neutral-900 mb-4">Explore Other Industries</h2>
          <p className="text-neutral-600">See how Koristu One transforms businesses across sectors</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {otherIndustries.map((industry) => {
            const Icon = industry.icon;
            return (
              <Link
                key={industry.href}
                href={industry.href}
                className="flex flex-col items-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1 text-center group"
              >
                <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center mb-3 group-hover:bg-blue-100 transition-colors">
                  <Icon className="text-blue-600" size={22} />
                </div>
                <span className="text-sm font-medium text-neutral-700 group-hover:text-blue-600 transition-colors">{industry.name}</span>
              </Link>
            );
          })}
        </div>
        <div className="text-center mt-8">
          <Link href="/industries" className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors">
            View All Industries <ArrowRight className="ml-2" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
