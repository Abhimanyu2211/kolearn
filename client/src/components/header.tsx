import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { Menu, X, BarChart3, ChevronDown } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const isHomePage = location === '/';

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center">
                <img src="/logo.png" alt="Koristu Logo" className="h-10 w-10 mr-3" />
                <span className="text-2xl font-bold text-neutral-800 font-poppins">Koristu One</span>
              </Link>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link href="/about" className="text-neutral-600 hover:text-primary transition-colors font-medium">
                About
              </Link>
              <Link href="/services" className="text-neutral-600 hover:text-primary transition-colors font-medium">
                Services
              </Link>
              <Link href="/features" className="text-neutral-600 hover:text-primary transition-colors font-medium">
                Features
              </Link>
              <div className="relative group">
                <Link href="/industries" className="text-neutral-600 hover:text-primary transition-colors font-medium flex items-center">
                  Industries
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Link>
                <div className="absolute left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                  <div className="py-2">
                    <Link href="/industries" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-blue-50 hover:text-blue-600">
                      All Industries
                    </Link>
                    <Link href="/industries/manufacturing" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-blue-50 hover:text-blue-600">
                      Manufacturing
                    </Link>
                    <Link href="/industries/retail" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-blue-50 hover:text-blue-600">
                      Retail & E-commerce
                    </Link>
                    <Link href="/industries/healthcare" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-blue-50 hover:text-blue-600">
                      Healthcare
                    </Link>
                    <Link href="/industries/education" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-blue-50 hover:text-blue-600">
                      Education
                    </Link>
                    <Link href="/industries/construction" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-blue-50 hover:text-blue-600">
                      Construction
                    </Link>
                    <Link href="/industries/services" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-blue-50 hover:text-blue-600">
                      Professional Services
                    </Link>
                    <Link href="/industries/food" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-blue-50 hover:text-blue-600">
                      Food & Beverage
                    </Link>
                    <Link href="/industries/distribution" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-blue-50 hover:text-blue-600">
                      Distribution & Logistics
                    </Link>
                    <Link href="/industries/jewellery" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-blue-50 hover:text-blue-600">
                      Jewellery Manufacturing & Trading
                    </Link>
                  </div>
                </div>
              </div>
              <Link href="/how-it-works" className="text-neutral-600 hover:text-primary transition-colors font-medium">
                How It Works
              </Link>
              <Link href="/results" className="text-neutral-600 hover:text-primary transition-colors font-medium">
                Results
              </Link>
              <Link href="/contact" className="text-neutral-600 hover:text-primary transition-colors font-medium">
                Contact
              </Link>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" className="text-neutral-600 hover:text-primary font-medium">
              Sign In
            </Button>
            <Link href="/book-call">
              <Button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-bold transition-colors">
                Book Free Call
              </Button>
            </Link>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-neutral-600 hover:text-primary"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link 
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 text-neutral-600 hover:text-primary font-medium w-full text-left"
              >
                Home
              </Link>
              <Link 
                href="/about"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 text-neutral-600 hover:text-primary font-medium w-full text-left"
              >
                About
              </Link>
              <Link 
                href="/services"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 text-neutral-600 hover:text-primary font-medium w-full text-left"
              >
                Services
              </Link>
              <Link 
                href="/features"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 text-neutral-600 hover:text-primary font-medium w-full text-left"
              >
                Features
              </Link>
              <Link 
                href="/industries"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 text-neutral-600 hover:text-primary font-medium w-full text-left"
              >
                Industries
              </Link>
              <Link 
                href="/how-it-works"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 text-neutral-600 hover:text-primary font-medium w-full text-left"
              >
                How It Works
              </Link>
              <Link 
                href="/results"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 text-neutral-600 hover:text-primary font-medium w-full text-left"
              >
                Results
              </Link>
              {isHomePage ? (
                <button 
                  onClick={() => scrollToSection('pricing')}
                  className="block px-3 py-2 text-neutral-600 hover:text-primary font-medium w-full text-left"
                >
                  Pricing
                </button>
              ) : (
                <Link 
                  href="/#pricing"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 text-neutral-600 hover:text-primary font-medium w-full text-left"
                >
                  Pricing
                </Link>
              )}
              <Link 
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 text-neutral-600 hover:text-primary font-medium w-full text-left"
              >
                Contact
              </Link>
              <div className="px-3 py-2 space-y-2">
                <Button variant="ghost" className="w-full text-neutral-600 hover:text-primary font-medium">
                  Sign In
                </Button>
                <Link href="/book-call" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full bg-primary hover:bg-primary-dark text-white font-medium">
                    Schedule Consultation
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
