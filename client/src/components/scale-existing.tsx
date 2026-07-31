import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { TrendingUp, Target, Zap, ArrowRight, Phone } from "lucide-react";

export default function ScaleExisting() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-800 mb-6">
            Focus Your Energy - 
            <span className="text-primary"> Scale What Matters</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-4xl mx-auto leading-relaxed">
            Whether you're running an established business or launching a startup, the key to success isn't jumping between ideas - it's building systems that scale. From traditional businesses selling cumin seeds to tech startups disrupting industries, the right tools can 10x any operation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <div className="bg-red-50 border border-red-200 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-red-600 mb-4">The Distraction Trap</h3>
              <ul className="space-y-3 text-neutral-700">
                <li className="flex items-center">
                  <span className="text-red-600 mr-3 font-bold">✗</span>
                  Constantly pivoting without proper systems
                </li>
                <li className="flex items-center">
                  <span className="text-red-600 mr-3 font-bold">✗</span>
                  Building without scalable infrastructure
                </li>
                <li className="flex items-center">
                  <span className="text-red-600 mr-3 font-bold">✗</span>
                  Wasting resources on manual processes
                </li>
                <li className="flex items-center">
                  <span className="text-red-600 mr-3 font-bold">✗</span>
                  Missing growth opportunities due to poor systems
                </li>
              </ul>
            </div>
          </div>

          <div>
            <div className="bg-green-50 border border-green-200 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-success mb-4">The System-First Approach</h3>
              <ul className="space-y-3 text-neutral-700">
                <li className="flex items-center">
                  <span className="text-success mr-3 font-bold">✓</span>
                  Build robust systems from day one
                </li>
                <li className="flex items-center">
                  <span className="text-success mr-3 font-bold">✓</span>
                  Scale efficiently with automated processes
                </li>
                <li className="flex items-center">
                  <span className="text-success mr-3 font-bold">✓</span>
                  Focus energy on what drives real growth
                </li>
                <li className="flex items-center">
                  <span className="text-success mr-3 font-bold">✓</span>
                  Achieve rapid scaling with cost-effective tools
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-blue-700 mb-6 text-center">For Established Businesses</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-blue-100 w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                  <Target className="text-blue-600" size={16} />
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-800 mb-1">Scale Your Proven Model</h4>
                  <p className="text-neutral-600 text-sm">Whether you're selling cumin seeds or running a construction company, your existing business has untapped millions waiting to be unlocked.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                  <TrendingUp className="text-blue-600" size={16} />
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-800 mb-1">Automate What You Do Manually</h4>
                  <p className="text-neutral-600 text-sm">Replace spreadsheets and phone calls with automated systems that handle customer management, inventory, and operations seamlessly.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-purple-700 mb-6 text-center">For Startups & New Ventures</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-purple-100 w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                  <Zap className="text-purple-600" size={16} />
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-800 mb-1">Build Your MVP Faster</h4>
                  <p className="text-neutral-600 text-sm">Skip months of development with ready-to-use business systems. Get your startup operational in weeks, not months.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-purple-100 w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                  <TrendingUp className="text-purple-600" size={16} />
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-800 mb-1">Scale Without Breaking</h4>
                  <p className="text-neutral-600 text-sm">Cost-effective systems that grow with you - from 10 customers to 10,000 without rebuilding your entire operation.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 text-center">
          <h3 className="text-3xl font-bold text-neutral-800 mb-4">Every Business Has Untapped Potential</h3>
          <p className="text-xl text-neutral-600 mb-8 max-w-3xl mx-auto">
            Whether you're scaling an established operation or building your startup's foundation, Koristu One provides the intelligent automation systems you need to grow efficiently and cost-effectively while maintaining personal customer relationships.
          </p>
          
          <div className="flex flex-col gap-4 justify-center items-center">
            <Link href="/book-call">
              <Button 
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 flex items-center"
              >
                <Phone className="mr-2" size={20} />
                SCHEDULE CONSULTATION
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <p className="text-sm text-neutral-500">🔥 Limited spots available - Book now!</p>
          </div>
        </div>
      </div>
    </section>
  );
}