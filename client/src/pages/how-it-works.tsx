import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  ArrowRight,
  CheckCircle,
  Play,
  Calendar,
  Users,
  BarChart3,
  Zap,
} from "lucide-react";

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              From Chaos to
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {" "}
                Clarity
              </span>
              <br />
              in 3 Simple Steps
            </h1>
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              No complex installations. No months of training. No IT headaches.
              Just a straightforward path from scattered tools to unified
              operations that actually work.
            </p>
          </div>
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {/* Step 1 */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center mb-6">
                  <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl mr-4">
                    1
                  </div>
                  <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
                    15 Minutes
                  </span>
                </div>
                <h2 className="text-4xl font-bold text-neutral-900 mb-6">
                  Tell Us About Your Business
                </h2>
                <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
                  No technical jargon. Just answer simple questions about how
                  your business operates today. What's working? What's driving
                  you crazy? What keeps you up at night?
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <CheckCircle className="text-green-600 mr-3" size={20} />
                    <span className="text-neutral-700">
                      Map your current workflow
                    </span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="text-green-600 mr-3" size={20} />
                    <span className="text-neutral-700">
                      Identify your biggest pain points
                    </span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="text-green-600 mr-3" size={20} />
                    <span className="text-neutral-700">
                      Set your growth targets
                    </span>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-8">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                  alt="Business consultation meeting"
                  className="rounded-xl w-full h-auto shadow-lg"
                />
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="bg-gradient-to-br from-purple-100 to-purple-50 rounded-2xl p-8">
                  <img
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                    alt="System configuration dashboard"
                    className="rounded-xl w-full h-auto shadow-lg"
                  />
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="flex items-center mb-6">
                  <div className="bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl mr-4">
                    2
                  </div>
                  <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-semibold">
                    24 Hours
                  </span>
                </div>
                <h2 className="text-4xl font-bold text-neutral-900 mb-6">
                  We Build Your Intelligent System
                </h2>
                <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
                  Our team configures Koristu One specifically for your
                  business. We migrate your data, set up intelligent automation workflows, and
                  create custom dashboards that show you exactly what you need
                  to know while your business runs itself.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <CheckCircle className="text-green-600 mr-3" size={20} />
                    <span className="text-neutral-700">
                      Data migration from your current tools
                    </span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="text-green-600 mr-3" size={20} />
                    <span className="text-neutral-700">
                      Intelligent automation workflows
                    </span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="text-green-600 mr-3" size={20} />
                    <span className="text-neutral-700">
                      Personalized training for your team
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center mb-6">
                  <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl mr-4">
                    3
                  </div>
                  <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold">
                    Day 1
                  </span>
                </div>
                <h2 className="text-4xl font-bold text-neutral-900 mb-6">
                  Watch Your Business Transform
                </h2>
                <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
                  From day one, you'll see exactly what's happening in your
                  business. Real-time insights, intelligent automation handling customer communications, and the
                  clarity you need to make confident decisions—all while your business operates on autopilot.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <CheckCircle className="text-green-600 mr-3" size={20} />
                    <span className="text-neutral-700">
                      Instant visibility across all operations
                    </span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="text-green-600 mr-3" size={20} />
                    <span className="text-neutral-700">
                      Automated reporting and alerts
                    </span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="text-green-600 mr-3" size={20} />
                    <span className="text-neutral-700">
                      40+ hours back in your week
                    </span>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-green-100 to-green-50 rounded-2xl p-8">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                  alt="Business analytics dashboard"
                  className="rounded-xl w-full h-auto shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Preview */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              What Happens Next?
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Within 30 days, you'll wonder how you ever ran your business any
              other way.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <BarChart3 className="text-blue-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                Week 1
              </h3>
              <p className="text-neutral-600 mb-4">
                Complete visibility into your operations. No more wondering
                "what's happening?"
              </p>
              <div className="text-3xl font-bold text-blue-600">
                100% Clarity
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="text-purple-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                Week 2
              </h3>
              <p className="text-neutral-600 mb-4">
                Automated workflows start saving you hours every day. Manual
                tasks become memories.
              </p>
              <div className="text-3xl font-bold text-purple-600">
                20+ hrs saved
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="text-green-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                Week 4
              </h3>
              <p className="text-neutral-600 mb-4">
                Your team is aligned, customers are happier, and you're making
                data-driven decisions.
              </p>
              <div className="text-3xl font-bold text-green-600">
                Total Control
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Stop Managing and Start Leading?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Book a 15-minute call to see exactly how Koristu One will transform
            your business operations. No sales pitch—just a clear roadmap to
            getting your life back.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book-call">
              <Button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-xl font-bold text-lg transition-colors">
                <Calendar className="mr-2" size={20} />
                Book Your Strategy Call
              </Button>
            </Link>
            <Button
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-xl font-bold text-lg transition-colors bg-transparent"
            >
              <Play className="mr-2 text-white" size={20} />
              <span className="text-white">Watch Demo</span>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
