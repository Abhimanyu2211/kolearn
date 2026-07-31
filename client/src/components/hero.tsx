import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Brain, Zap, Target } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-white pt-20 pb-24" style={{ backgroundColor: '#ffffff', backgroundImage: 'none' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="mb-8">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-sm font-bold tracking-wide uppercase">
              The Future of Business Operations
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-neutral-900 leading-tight mb-8">
            Your Business Deserves
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Autopilot</span>
          </h1>
          
          <p className="text-lg md:text-xl lg:text-2xl text-neutral-600 mb-12 leading-relaxed max-w-3xl mx-auto">
            Stop managing your business with spreadsheets and scattered tools. Koristu One is the intelligent operating system that runs everything—from automated customer communications to smart inventory management—so your business operates itself while you focus on growth.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link href="/book-call">
              <Button 
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-xl"
              >
                See How It Works
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link href="/features">
              <Button 
                variant="outline"
                className="border-2 border-neutral-300 hover:border-neutral-400 text-neutral-700 px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
              >
                Explore Features
              </Button>
            </Link>
          </div>
          
          <div className="text-center mb-12">
            <p className="text-neutral-600 mb-3">
              Need solutions tailored to your industry? See how we transform businesses like yours.
            </p>
            <Link href="/industries">
              <Button 
                variant="outline"
                className="border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-semibold transition-all"
              >
                View Industry Solutions
                <ArrowRight className="ml-2" size={16} />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-3 gap-4 md:gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Brain className="text-green-600" size={32} />
              </div>
              <div className="text-2xl font-bold text-neutral-900">40+ Hours</div>
              <div className="text-neutral-600">Saved Per Week</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Zap className="text-blue-600" size={32} />
              </div>
              <div className="text-2xl font-bold text-neutral-900">10x Faster</div>
              <div className="text-neutral-600">Decision Making</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Target className="text-purple-600" size={32} />
              </div>
              <div className="text-2xl font-bold text-neutral-900">25% Growth</div>
              <div className="text-neutral-600">Average ROI</div>
            </div>
          </div>
        </div>
        
        {/* Visual representation */}
        <div className="relative max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600" 
              alt="Unified business dashboard showing real-time analytics" 
              className="rounded-2xl w-full h-auto shadow-lg" 
            />
          </div>
          
          {/* Floating achievement badges */}
          <div className="hidden sm:block absolute -top-4 -left-4 bg-white rounded-xl shadow-xl p-4 border">
            <div className="text-xs text-neutral-500 uppercase tracking-wide">Customer Growth</div>
            <div className="text-2xl font-bold text-green-600">+347%</div>
          </div>
          
          <div className="hidden sm:block absolute -bottom-4 -right-4 bg-white rounded-xl shadow-xl p-4 border">
            <div className="text-xs text-neutral-500 uppercase tracking-wide">Time Saved</div>
            <div className="text-2xl font-bold text-blue-600">156 hrs/mo</div>
          </div>
        </div>
      </div>
    </section>
  );
}
