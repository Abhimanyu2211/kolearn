import Header from "@/components/header";
import Footer from "@/components/footer";
import ExploreIndustries from "@/components/explore-industries";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Heart, 
  Users, 
  Calendar, 
  FileText, 
  CheckCircle, 
  Target, 
  TrendingUp,
  ArrowRight,
  Phone,
  Shield,
  Clock,
  DollarSign,
  Award,
  Stethoscope,
  Pill,
  Activity
} from "lucide-react";

export default function Healthcare() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              Healthcare Management
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {" "}System
              </span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              Streamline healthcare operations with comprehensive patient management, 
              appointment scheduling, and regulatory compliance. Perfect for hospitals, 
              clinics, and healthcare providers across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book-call">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
                >
                  Schedule Healthcare Demo
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Healthcare Challenges */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Healthcare Challenges That Affect Patient Care
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Modern healthcare providers face complex operational challenges that impact both efficiency and patient satisfaction
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Calendar,
                title: "Appointment Management Chaos",
                description: "Double bookings, long wait times, and poor scheduling leading to patient dissatisfaction",
                solution: "Intelligent appointment scheduling with automated reminders and conflict resolution"
              },
              {
                icon: FileText,
                title: "Paper-Based Records",
                description: "Lost files, incomplete medical histories, and difficulty sharing patient information",
                solution: "Digital patient records with secure sharing and comprehensive medical history tracking"
              },
              {
                icon: Users,
                title: "Staff Coordination Issues",
                description: "Poor communication between departments leading to delays and errors",
                solution: "Integrated communication platform with role-based access and real-time updates"
              },
              {
                icon: DollarSign,
                title: "Insurance & Billing Complexity",
                description: "Manual insurance processing and billing errors affecting cash flow",
                solution: "Automated insurance claim processing with integrated billing and payment tracking"
              },
              {
                icon: Pill,
                title: "Inventory Management",
                description: "Medicine stockouts or expired drugs affecting patient care",
                solution: "Automated inventory management with expiry tracking and supplier integration"
              },
              {
                icon: Shield,
                title: "Compliance Challenges",
                description: "Difficulty maintaining regulatory compliance and audit trails",
                solution: "Built-in compliance management with automated reporting and audit trails"
              }
            ].map((challenge, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <challenge.icon className="text-red-600" size={32} />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-4">{challenge.title}</h3>
                <p className="text-neutral-600 mb-4">{challenge.description}</p>
                <div className="border-t pt-4">
                  <p className="text-sm text-green-700 font-medium">Our Solution:</p>
                  <p className="text-sm text-neutral-700">{challenge.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Healthcare Features */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Complete Healthcare Management Suite
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Everything you need to run a modern healthcare facility efficiently
            </p>
          </div>

          <div className="grid gap-12">
            {[
              {
                title: "Patient Management System",
                description: "Comprehensive patient records with medical history, treatment plans, and communication tracking",
                features: [
                  "Digital patient records with photo and document storage",
                  "Medical history tracking with family history",
                  "Treatment plan management with progress tracking",
                  "Patient communication portal with secure messaging",
                  "Insurance information and pre-authorization management",
                  "Appointment history and visit summaries",
                  "Referral management with specialist coordination",
                  "Patient feedback and satisfaction tracking"
                ],
                benefits: [
                  "Reduce patient wait times by 40%",
                  "Improve treatment accuracy with complete history",
                  "Enhance patient satisfaction scores",
                  "Streamline referral processes"
                ]
              },
              {
                title: "Appointment Scheduling",
                description: "Intelligent scheduling system that optimizes doctor time and reduces patient wait times",
                features: [
                  "Multi-doctor calendar with conflict resolution",
                  "Automated appointment reminders via SMS/email",
                  "Online appointment booking for patients",
                  "Emergency slot management",
                  "Wait time estimation and queue management",
                  "Recurring appointment scheduling",
                  "Cancellation and rescheduling automation",
                  "Resource allocation for procedures"
                ],
                benefits: [
                  "Reduce no-shows by 60%",
                  "Optimize doctor utilization",
                  "Improve patient experience",
                  "Minimize administrative overhead"
                ]
              },
              {
                title: "Medical Billing & Insurance",
                description: "Automated billing system with insurance claim processing and payment tracking",
                features: [
                  "Automated insurance claim generation",
                  "Multi-insurance company integration",
                  "Real-time eligibility verification",
                  "Billing code management (ICD-10, CPT)",
                  "Payment processing and reconciliation",
                  "Outstanding receivables tracking",
                  "Insurance denial management",
                  "Financial reporting and analytics"
                ],
                benefits: [
                  "Reduce billing errors by 80%",
                  "Faster insurance claim processing",
                  "Improve cash flow by 45%",
                  "Minimize payment delays"
                ]
              },
              {
                title: "Pharmacy & Inventory",
                description: "Complete pharmacy management with drug inventory, prescription tracking, and expiry monitoring",
                features: [
                  "Drug inventory management with batch tracking",
                  "Prescription management and verification",
                  "Expiry date monitoring and alerts",
                  "Supplier management and purchase orders",
                  "Drug interaction checking",
                  "Controlled substance tracking",
                  "Insurance coverage verification for medications",
                  "Pharmacy billing and insurance claims"
                ],
                benefits: [
                  "Reduce medicine wastage by 70%",
                  "Prevent drug interactions",
                  "Ensure regulatory compliance",
                  "Optimize inventory costs"
                ]
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="grid lg:grid-cols-2 gap-8 p-8">
                  <div>
                    <h3 className="text-2xl font-bold text-neutral-900 mb-4">{feature.title}</h3>
                    <p className="text-neutral-600 mb-6">{feature.description}</p>
                    
                    <h4 className="text-lg font-bold text-neutral-800 mb-4">Key Features</h4>
                    <div className="space-y-3">
                      {feature.features.map((item, i) => (
                        <div key={i} className="flex items-start">
                          <CheckCircle className="text-green-600 mr-3 flex-shrink-0 mt-0.5" size={16} />
                          <span className="text-neutral-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6">
                    <h4 className="text-lg font-bold text-blue-600 mb-4">Expected Benefits</h4>
                    <div className="space-y-3">
                      {feature.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-start">
                          <TrendingUp className="text-green-600 mr-3 flex-shrink-0 mt-0.5" size={16} />
                          <span className="text-neutral-700 font-medium">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Healthcare Facility Types */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Healthcare Facilities We Serve
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Specialized solutions for different healthcare providers
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Hospitals",
                description: "Multi-department management with complex workflows",
                features: ["Multi-department coordination", "Complex billing", "Bed management"]
              },
              {
                title: "Clinics",
                description: "Streamlined operations for small to medium practices",
                features: ["Appointment scheduling", "Patient records", "Basic billing"]
              },
              {
                title: "Diagnostic Centers",
                description: "Test management with result tracking and reporting",
                features: ["Test scheduling", "Result management", "Equipment tracking"]
              },
              {
                title: "Pharmacies",
                description: "Medicine inventory and prescription management",
                features: ["Drug inventory", "Prescription tracking", "Insurance billing"]
              },
              {
                title: "Dental Practices",
                description: "Specialized dental workflows and treatment planning",
                features: ["Treatment planning", "Dental charts", "Procedure tracking"]
              },
              {
                title: "Eye Care Centers",
                description: "Vision testing and optical inventory management",
                features: ["Vision testing", "Optical inventory", "Frame management"]
              },
              {
                title: "Physiotherapy",
                description: "Exercise planning and progress tracking",
                features: ["Exercise planning", "Progress tracking", "Equipment scheduling"]
              },
              {
                title: "Mental Health",
                description: "Therapy session management and treatment tracking",
                features: ["Session scheduling", "Treatment notes", "Progress tracking"]
              }
            ].map((type, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Heart className="text-blue-600" size={24} />
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-3">{type.title}</h3>
                <p className="text-neutral-600 mb-4 text-sm">{type.description}</p>
                <div className="space-y-2">
                  {type.features.map((feature, i) => (
                    <div key={i} className="flex items-center">
                      <Award className="text-green-600 mr-2" size={12} />
                      <span className="text-xs text-neutral-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Healthcare ROI */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-neutral-900 mb-6">
            Healthcare Transformation Results
          </h2>
          <p className="text-xl text-neutral-600 mb-12">
            Real improvements achieved by healthcare providers using Koristu One
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Activity className="text-green-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-green-600 mb-2">85%</div>
              <div className="text-neutral-600">Patient Satisfaction</div>
              <div className="text-sm text-neutral-500 mt-2">Improvement in ratings</div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-blue-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-blue-600 mb-2">60%</div>
              <div className="text-neutral-600">Reduced Wait Times</div>
              <div className="text-sm text-neutral-500 mt-2">Average across all facilities</div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="text-purple-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-purple-600 mb-2">40%</div>
              <div className="text-neutral-600">Revenue Increase</div>
              <div className="text-sm text-neutral-500 mt-2">Through improved efficiency</div>
            </div>
          </div>

          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-3" size={24} />
              Schedule Healthcare Consultation
            </Button>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Healthcare Operations?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of healthcare providers across India who have improved patient care 
            and operational efficiency with Koristu One's comprehensive healthcare management system.
          </p>
          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-3" size={24} />
              Start Your Healthcare Transformation
            </Button>
          </Link>
        </div>
      </section>

      <ExploreIndustries currentIndustry="/industries/healthcare" />

      <Footer />
    </div>
  );
}