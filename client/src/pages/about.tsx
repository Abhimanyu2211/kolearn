import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Target, Zap, Shield } from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function About() {

  return (
    <div className="min-h-screen bg-white">
      <Header />
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-800 mb-6">
              About <span className="text-primary">Koristu One</span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              We're Kaiten Software, and we built Koristu One because we saw too many brilliant business owners drowning in operational chaos. Your business deserves systems that work as hard as you do.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-neutral-800 mb-6">Our Mission</h2>
              <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
                Every business owner should be able to focus on what they do best - serving customers and growing their business. Not wrestling with spreadsheets, chasing invoices, or manually tracking inventory.
              </p>
              <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                That's why we created Koristu One - to give you back 40+ hours per week by automating the operational tasks that eat away at your time and energy.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-semibold flex items-center">
                    Get Your Time Back
                    <ArrowRight className="ml-2" size={18} />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="bg-primary/5 rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">40+</div>
                  <div className="text-sm text-neutral-600">Hours Saved Weekly</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">500+</div>
                  <div className="text-sm text-neutral-600">Businesses Transformed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
                  <div className="text-sm text-neutral-600">System Uptime</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                  <div className="text-sm text-neutral-600">Expert Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-800 mb-6">What Drives Us</h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Our values aren't just words on a wall - they're the principles that guide every decision we make.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl p-6 text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-neutral-800 mb-4">Customer First</h3>
              <p className="text-neutral-600">
                Your success is our success. Every feature we build, every support interaction, every decision starts with "How does this help our customers?"
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-neutral-800 mb-4">Simplicity</h3>
              <p className="text-neutral-600">
                Business is complex enough. Your tools shouldn't be. We believe in making powerful software that's actually easy to use.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="text-purple-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-neutral-800 mb-4">Innovation</h3>
              <p className="text-neutral-600">
                We're constantly pushing the boundaries of what business software can do, always looking for better ways to serve you.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="text-red-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-neutral-800 mb-4">Trust</h3>
              <p className="text-neutral-600">
                Your data is your business. We take security seriously and are transparent about how we protect your information.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-800 mb-6">The Team Behind Koristu One</h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              We're a team of business software experts, entrepreneurs, and problem-solvers who understand the challenges you face because we've been there too.
            </p>
          </div>

          <div className="bg-primary/5 rounded-2xl p-8 lg:p-12">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-neutral-800 mb-4">Kaiten Software</h3>
              <p className="text-lg text-neutral-600 mb-6 max-w-4xl mx-auto">
                Founded by entrepreneurs who built and scaled multiple businesses, we know firsthand the pain of managing operations without the right systems. We've been in your shoes - staying up late reconciling accounts, manually tracking inventory, and losing deals because of poor follow-up.
              </p>
              <p className="text-lg text-neutral-600">
                That experience drives everything we do. We're not just building software - we're building the solution we wish we'd had when we were growing our own businesses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-neutral-800 mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl text-neutral-600 mb-8">
            Join hundreds of business owners who've already taken back control of their operations with Koristu One.
          </p>
          <Link href="/contact">
            <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center mx-auto">
              Start Your Transformation
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}