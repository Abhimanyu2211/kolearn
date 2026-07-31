import { BarChart3 } from "lucide-react";
import { FaTwitter, FaFacebook, FaLinkedin, FaYoutube } from "react-icons/fa";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-neutral-800 text-white py-16 pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center mb-6">
              <img src="/logo.png" alt="Koristu Logo" className="h-10 w-10 mr-3" />
              <span className="text-2xl font-bold">Koristu One</span>
            </div>
            <div className="text-xs text-neutral-500 mb-2">Powered by Kaiten Software</div>
            <p className="text-neutral-400 mb-6">
              Industry-leading business management platform that saves you 40+ hours per week and increases profits by 25%. Stop the chaos, start succeeding.
            </p>
            <div className="flex space-x-4">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-primary transition-colors p-2 -m-1">
                <FaTwitter size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-primary transition-colors p-2 -m-1">
                <FaFacebook size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-primary transition-colors p-2 -m-1">
                <FaLinkedin size={20} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-primary transition-colors p-2 -m-1">
                <FaYoutube size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6">Product</h4>
            <ul className="space-y-3">
              <li><Link href="/features" className="text-neutral-400 hover:text-white transition-colors">Features</Link></li>
              <li><Link href="/#pricing" className="text-neutral-400 hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/services" className="text-neutral-400 hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/how-it-works" className="text-neutral-400 hover:text-white transition-colors">How It Works</Link></li>
              <li><Link href="/results" className="text-neutral-400 hover:text-white transition-colors">Results</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-neutral-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/industries" className="text-neutral-400 hover:text-white transition-colors">Industries</Link></li>
              <li><Link href="/contact" className="text-neutral-400 hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/book-call" className="text-neutral-400 hover:text-white transition-colors">Book a Call</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6">Industries</h4>
            <ul className="space-y-3">
              <li><Link href="/industries/manufacturing" className="text-neutral-400 hover:text-white transition-colors">Manufacturing</Link></li>
              <li><Link href="/industries/retail" className="text-neutral-400 hover:text-white transition-colors">Retail & E-commerce</Link></li>
              <li><Link href="/industries/healthcare" className="text-neutral-400 hover:text-white transition-colors">Healthcare</Link></li>
              <li><Link href="/industries/construction" className="text-neutral-400 hover:text-white transition-colors">Construction</Link></li>
              <li><Link href="/industries/food" className="text-neutral-400 hover:text-white transition-colors">Food & Beverage</Link></li>
              <li><Link href="/industries/distribution" className="text-neutral-400 hover:text-white transition-colors">Distribution</Link></li>
              <li><Link href="/industries/jewellery" className="text-neutral-400 hover:text-white transition-colors">Jewellery</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-neutral-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-neutral-400 mb-4 md:mb-0">
            © {new Date().getFullYear()} Kaiten Software. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link href="/privacy" className="text-neutral-400 hover:text-white transition-colors text-sm">Privacy Policy</Link>
            <Link href="/terms" className="text-neutral-400 hover:text-white transition-colors text-sm">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
