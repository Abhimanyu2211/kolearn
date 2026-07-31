import { Bot, Zap, MessageCircle, BarChart3, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function AutomationShowcase() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-800 mb-6">
            Your Business on 
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Autopilot</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            While you sleep, our intelligent automation handles customer communications, processes orders, 
            updates inventory, and keeps your business running smoothly 24/7.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold text-neutral-800 mb-6">
              Intelligent Customer Communications
            </h3>
            <p className="text-lg text-neutral-600 mb-8">
              Never miss another customer inquiry. Our smart automation handles initial responses, 
              qualifies leads, schedules appointments, and even processes orders - all while 
              sounding completely natural and professional.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-lg mr-4">
                  <MessageCircle className="text-blue-600" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-800 mb-1">Smart Customer Support</h4>
                  <p className="text-neutral-600">Handles 80% of customer inquiries automatically with intelligent responses</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-lg mr-4">
                  <Bot className="text-blue-600" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-800 mb-1">Lead Qualification</h4>
                  <p className="text-neutral-600">Automatically identifies hot prospects and schedules them for your sales team</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-lg mr-4">
                  <Clock className="text-blue-600" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-800 mb-1">24/7 Availability</h4>
                  <p className="text-neutral-600">Never lose a customer because no one was available to help them</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-6 mb-6">
              <h4 className="font-bold text-lg mb-2">Live Example</h4>
              <div className="text-sm opacity-90">
                <div className="mb-2">
                  <span className="font-semibold">Customer:</span> "Hi, I'm interested in your services for my restaurant."
                </div>
                <div className="mb-2">
                  <span className="font-semibold">AI:</span> "Great! I'd be happy to help. What's your biggest challenge with restaurant management right now?"
                </div>
                <div className="mb-2">
                  <span className="font-semibold">Customer:</span> "Inventory management is killing me."
                </div>
                <div>
                  <span className="font-semibold">AI:</span> "I understand completely. Let me schedule a consultation with our restaurant specialist. Are you available Tuesday at 2 PM?"
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">↳ Meeting Scheduled</div>
              <div className="text-sm text-neutral-600">Automatically added to calendar with customer details</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Zap className="text-purple-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-neutral-800 mb-4">Smart Workflows</h3>
            <p className="text-neutral-600 mb-4">
              Automatically trigger actions based on customer behavior, inventory levels, or business rules.
            </p>
            <div className="text-3xl font-bold text-purple-600">500+</div>
            <div className="text-sm text-neutral-500">Automated Tasks Daily</div>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <MessageCircle className="text-blue-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-neutral-800 mb-4">Intelligent Responses</h3>
            <p className="text-neutral-600 mb-4">
              AI-powered communication that understands context and responds appropriately to customer needs.
            </p>
            <div className="text-3xl font-bold text-blue-600">95%</div>
            <div className="text-sm text-neutral-500">Customer Satisfaction</div>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <BarChart3 className="text-green-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-neutral-800 mb-4">Data-Driven Decisions</h3>
            <p className="text-neutral-600 mb-4">
              Real-time insights and automated reporting help you make smarter business decisions faster.
            </p>
            <div className="text-3xl font-bold text-green-600">10x</div>
            <div className="text-sm text-neutral-500">Faster Decisions</div>
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-bold text-neutral-800 mb-4">
            Ready to Put Your Business on Autopilot?
          </h3>
          <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
            See how our intelligent automation can transform your business operations and free up your time to focus on growth.
          </p>
          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              Schedule Your Consultation
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}