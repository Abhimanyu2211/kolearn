import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Check, Phone } from "lucide-react";

export default function Pricing() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-800 mb-6 font-poppins">
            Ready to Transform 
            <span className="text-primary"> Your Business?</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto font-helvetica">
            Schedule a consultation to discover how our paid services can save you 40+ hours per week and increase your profits by 25%.
          </p>
        </div>
        
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-12 text-center border-2 border-blue-200 mb-12">
          <h3 className="text-3xl font-bold text-neutral-800 mb-6 font-poppins">Here's What You'll Discover In Your Consultation</h3>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h4 className="font-bold text-lg mb-2">Business Chaos Audit</h4>
              <p className="text-neutral-600">We'll identify exactly where you're losing time, money, and sanity in your current operations.</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h4 className="font-bold text-lg mb-2">Custom Growth Strategy</h4>
              <p className="text-neutral-600">Get a personalized roadmap to scale your business without working more hours.</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h4 className="font-bold text-lg mb-2">Implementation Plan</h4>
              <p className="text-neutral-600">Walk away with a clear 30-day action plan to transform your business.</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12 opacity-50">
          {/* Pricing plans shown but grayed out */}
          <div className="bg-white rounded-2xl p-8 shadow-lg relative">
            <div className="absolute inset-0 bg-gray-900/10 rounded-2xl flex items-center justify-center">
              <div className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold">
                Call Required
              </div>
            </div>
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-neutral-800 mb-2">Time Saver</h3>
              <p className="text-neutral-600 mb-6">Get your weekends back</p>
              <div className="mb-4">
                <span className="text-2xl font-bold text-success">Call for Pricing</span>
              </div>
              <p className="text-sm text-neutral-600">Save 20+ hours weekly</p>
              <div className="bg-green-50 p-3 rounded-lg mt-4">
                <p className="text-sm text-success font-semibold">Discuss ROI on call</p>
              </div>
            </div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center">
                <Check className="text-success mr-3" size={20} />
                <span className="text-neutral-600">Stop working weekends</span>
              </li>
              <li className="flex items-center">
                <Check className="text-success mr-3" size={20} />
                <span className="text-neutral-600">Never run out of inventory</span>
              </li>
              <li className="flex items-center">
                <Check className="text-success mr-3" size={20} />
                <span className="text-neutral-600">Know your profit instantly</span>
              </li>
              <li className="flex items-center">
                <Check className="text-success mr-3" size={20} />
                <span className="text-neutral-600">Automated customer follow-ups</span>
              </li>
              <li className="flex items-center">
                <Check className="text-success mr-3" size={20} />
                <span className="text-neutral-600">Works on any device</span>
              </li>
            </ul>
            
            <Button 
              onClick={scrollToContact}
              className="w-full bg-success hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition-colors"
            >
              Save 20+ Hours This Week
            </Button>
          </div>
          
          {/* Professional Plan */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border-2 border-primary relative">
            <div className="absolute inset-0 bg-gray-900/10 rounded-2xl flex items-center justify-center">
              <div className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold">
                Call Required
              </div>
            </div>
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold">
                Most Popular
              </span>
            </div>
            
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-neutral-800 mb-2">Growth Accelerator</h3>
              <p className="text-neutral-600 mb-6">Reclaim your life and scale faster</p>
              <div className="mb-4">
                <span className="text-2xl font-bold text-primary">Call for Pricing</span>
              </div>
              <p className="text-sm text-neutral-600">Save 40+ hours weekly</p>
              <div className="bg-blue-50 p-3 rounded-lg mt-4">
                <p className="text-sm text-primary font-semibold">Discuss ROI on call</p>
              </div>
            </div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center">
                <Check className="text-success mr-3" size={20} />
                <span className="text-neutral-600">Complete business automation</span>
              </li>
              <li className="flex items-center">
                <Check className="text-success mr-3" size={20} />
                <span className="text-neutral-600">Predict customer behavior</span>
              </li>
              <li className="flex items-center">
                <Check className="text-success mr-3" size={20} />
                <span className="text-neutral-600">Eliminate manual data entry</span>
              </li>
              <li className="flex items-center">
                <Check className="text-success mr-3" size={20} />
                <span className="text-neutral-600">Connect all your apps</span>
              </li>
              <li className="flex items-center">
                <Check className="text-success mr-3" size={20} />
                <span className="text-neutral-600">24/7 peace of mind</span>
              </li>
              <li className="flex items-center">
                <Check className="text-success mr-3" size={20} />
                <span className="text-neutral-600">Scale without stress</span>
              </li>
            </ul>
            
            <Button 
              onClick={scrollToContact}
              className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition-colors"
            >
              Transform My Business Now
            </Button>
          </div>
          
          {/* Enterprise Plan */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow relative">
            <div className="absolute inset-0 bg-gray-900/10 rounded-2xl flex items-center justify-center">
              <div className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold">
                Call Required
              </div>
            </div>
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-neutral-800 mb-2">Enterprise Freedom</h3>
              <p className="text-neutral-600 mb-6">Complete business transformation</p>
              <div className="mb-4">
                <span className="text-2xl font-bold text-neutral-800">Call for Pricing</span>
              </div>
              <p className="text-sm text-neutral-600">Save 60+ hours weekly</p>
              <div className="bg-neutral-50 p-3 rounded-lg mt-4">
                <p className="text-sm text-neutral-800 font-semibold">Discuss ROI on call</p>
              </div>
            </div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center">
                <Check className="text-success mr-3" size={20} />
                <span className="text-neutral-600">Your own business empire</span>
              </li>
              <li className="flex items-center">
                <Check className="text-success mr-3" size={20} />
                <span className="text-neutral-600">Zero manual work</span>
              </li>
              <li className="flex items-center">
                <Check className="text-success mr-3" size={20} />
                <span className="text-neutral-600">Predict market trends</span>
              </li>
              <li className="flex items-center">
                <Check className="text-success mr-3" size={20} />
                <span className="text-neutral-600">Custom everything</span>
              </li>
              <li className="flex items-center">
                <Check className="text-success mr-3" size={20} />
                <span className="text-neutral-600">Personal business coach</span>
              </li>
              <li className="flex items-center">
                <Check className="text-success mr-3" size={20} />
                <span className="text-neutral-600">Your brand, your way</span>
              </li>
            </ul>
            
            <Button 
              onClick={scrollToContact}
              className="w-full bg-neutral-800 hover:bg-neutral-700 text-white py-3 rounded-lg font-semibold transition-colors"
            >
              I Want Complete Freedom
            </Button>
          </div>
        </div>
        
        {/* Call Booking CTA */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-12 text-center border-2 border-red-200">
            <div className="mb-6">
              <span className="bg-red-600 text-white px-6 py-3 rounded-full text-lg font-bold inline-flex items-center">
                🔥 LIMITED TIME - Book Now!
              </span>
            </div>
            <h3 className="text-3xl font-bold text-neutral-800 mb-6">Get Your Business Transformation Consultation</h3>
            <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
              Discover exactly how to eliminate chaos, save 40+ hours per week, and increase profits by 25%. We'll discuss our services and provide customized pricing based on your needs.
            </p>
            <Link href="/book-call">
              <Button 
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
              >
                <Phone className="mr-3" size={24} />
                SCHEDULE CONSULTATION
              </Button>
            </Link>
            <p className="text-sm text-neutral-500 mt-4">⚠️ Only 20 spots available this month</p>
          </div>
        </div>
      </div>
    </section>
  );
}
