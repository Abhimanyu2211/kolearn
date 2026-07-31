import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle, Users, TrendingUp, Database, Shield, Clock, Zap } from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function Services() {

  const services = [
    {
      icon: Database,
      title: "Complete Business Management",
      description: "Unified platform handling CRM, inventory, accounting, and operations in one seamless system.",
      features: [
        "Customer relationship management",
        "Inventory tracking and management",
        "Financial accounting and reporting",
        "Order processing and fulfillment",
        "Project management tools"
      ]
    },
    {
      icon: TrendingUp,
      title: "Business Process Automation",
      description: "Eliminate manual tasks and streamline operations with intelligent automation workflows.",
      features: [
        "Automated invoice generation",
        "Smart inventory reordering",
        "Customer follow-up sequences",
        "Report generation and distribution",
        "Task assignment and tracking"
      ]
    },
    {
      icon: Users,
      title: "Team Collaboration Hub",
      description: "Keep your entire team synchronized with real-time collaboration and communication tools.",
      features: [
        "Real-time team messaging",
        "Document sharing and version control",
        "Task delegation and tracking",
        "Team performance analytics",
        "Role-based access controls"
      ]
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level security protecting your business data with advanced encryption and compliance.",
      features: [
        "End-to-end data encryption",
        "Regular security audits",
        "GDPR and compliance ready",
        "Automated backups",
        "Role-based permissions"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-800 mb-6">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              Everything you need to run your business efficiently, from customer management to financial reporting, all in one powerful platform.
            </p>
            <Link href="/contact">
              <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center mx-auto">
                Get Started Today
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <Card key={index} className="border-2 border-neutral-200 hover:border-primary/30 transition-colors">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4 mb-6">
                    <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0">
                      <service.icon className="text-primary" size={32} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-neutral-800 mb-3">{service.title}</h3>
                      <p className="text-neutral-600 text-lg">{service.description}</p>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <CheckCircle className="text-success mr-3 flex-shrink-0" size={20} />
                        <span className="text-neutral-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Process */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-800 mb-6">How We Get You Up and Running</h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Our proven implementation process ensures you're seeing results within weeks, not months.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="text-center">
              <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h3 className="text-xl font-bold text-neutral-800 mb-4">Discovery Call</h3>
              <p className="text-neutral-600">
                We understand your business, current challenges, and specific needs in a detailed consultation.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h3 className="text-xl font-bold text-neutral-800 mb-4">Custom Setup</h3>
              <p className="text-neutral-600">
                We configure Koristu One specifically for your business processes, workflows, and requirements.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h3 className="text-xl font-bold text-neutral-800 mb-4">Data Migration</h3>
              <p className="text-neutral-600">
                We safely transfer your existing data from spreadsheets, old systems, and other tools.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">4</span>
              </div>
              <h3 className="text-xl font-bold text-neutral-800 mb-4">Team Training</h3>
              <p className="text-neutral-600">
                We train your team and provide ongoing support to ensure everyone's confident using the system.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Support & Maintenance */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-neutral-800 mb-6">Ongoing Support That Actually Helps</h2>
              <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
                Your subscription includes more than just software access. You get a dedicated support team that understands your business and is invested in your success.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start space-x-3">
                  <Clock className="text-primary mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h4 className="font-semibold text-neutral-800">24/7 Support</h4>
                    <p className="text-sm text-neutral-600">Round-the-clock assistance when you need it</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Zap className="text-primary mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h4 className="font-semibold text-neutral-800">Regular Updates</h4>
                    <p className="text-sm text-neutral-600">Continuous improvements and new features</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Users className="text-primary mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h4 className="font-semibold text-neutral-800">Expert Guidance</h4>
                    <p className="text-sm text-neutral-600">Business process optimization advice</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Shield className="text-primary mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h4 className="font-semibold text-neutral-800">Data Security</h4>
                    <p className="text-sm text-neutral-600">Enterprise-grade security and backups</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-primary/5 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-neutral-800 mb-6">What's Included</h3>
              <ul className="space-y-4">
                <li className="flex items-center">
                  <CheckCircle className="text-success mr-3 flex-shrink-0" size={20} />
                  <span className="text-neutral-700">Unlimited support tickets</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-success mr-3 flex-shrink-0" size={20} />
                  <span className="text-neutral-700">Monthly optimization reviews</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-success mr-3 flex-shrink-0" size={20} />
                  <span className="text-neutral-700">Free system updates and upgrades</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-success mr-3 flex-shrink-0" size={20} />
                  <span className="text-neutral-700">Training for new team members</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-success mr-3 flex-shrink-0" size={20} />
                  <span className="text-neutral-700">Custom report development</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-neutral-800 mb-6">Ready to Streamline Your Business?</h2>
          <p className="text-xl text-neutral-600 mb-8">
            Let's discuss how Koristu One can transform your operations and give you back control of your business.
          </p>
          <Link href="/contact">
            <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center mx-auto">
              Schedule Your Discovery Call
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}