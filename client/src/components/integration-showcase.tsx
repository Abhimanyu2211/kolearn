import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Phone, Zap, Users, TrendingUp } from "lucide-react";

export default function IntegrationShowcase() {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-50 to-indigo-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-neutral-800 mb-6 font-poppins">
          One Platform. Every Business Function.
        </h2>
        <p className="text-lg text-neutral-600 mb-12 max-w-3xl mx-auto font-helvetica">
          Stop juggling multiple systems. Koristu One unifies manufacturing, CRM, finance, HR & more 
          into one cloud suite so your teams work from a single source of truth.
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Zap className="text-blue-600" size={24} />
            </div>
            <h3 className="font-bold text-lg mb-2 font-poppins">Manufacturing</h3>
            <p className="text-neutral-600 text-sm font-helvetica">Production planning to dispatch tracking</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="text-green-600" size={24} />
            </div>
            <h3 className="font-bold text-lg mb-2 font-poppins">CRM & Sales</h3>
            <p className="text-neutral-600 text-sm font-helvetica">360° customer view and pipeline management</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="text-purple-600" size={24} />
            </div>
            <h3 className="font-bold text-lg mb-2 font-poppins">Finance & HR</h3>
            <p className="text-neutral-600 text-sm font-helvetica">Real-time ledgers and self-service portals</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Zap className="text-orange-600" size={24} />
            </div>
            <h3 className="font-bold text-lg mb-2 font-poppins">Inventory</h3>
            <p className="text-neutral-600 text-sm font-helvetica">99.5% accuracy with real-time tracking</p>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl p-8 shadow-lg max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-neutral-800 mb-4 font-poppins">
            Ready to See How It All Works Together?
          </h3>
          <p className="text-neutral-600 mb-6 font-helvetica">
            Book a personalized demo and discover how enterprise-level systems (used by Fortune 500s) can transform your growing business - at a price that actually makes sense.
          </p>
          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-2" size={20} />
              SCHEDULE CONSULTATION
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}