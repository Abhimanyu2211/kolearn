import Header from "@/components/header";
import Footer from "@/components/footer";
import ExploreIndustries from "@/components/explore-industries";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Briefcase, 
  Users, 
  Clock, 
  Calendar, 
  CheckCircle, 
  Target, 
  TrendingUp,
  ArrowRight,
  Phone,
  DollarSign,
  Award,
  FileText,
  Settings
} from "lucide-react";

export default function Services() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              Professional Services
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {" "}Management
              </span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              Streamline service delivery with comprehensive client management, 
              project tracking, and billing automation. Perfect for consulting firms, 
              agencies, and professional service providers across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book-call">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
                >
                  Schedule Services Demo
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Challenges */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Professional Services Challenges That Impact Growth
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Service providers face unique operational challenges that affect both client satisfaction and business profitability
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "Time Tracking & Billing",
                description: "Manual time tracking leading to billing errors and revenue leakage",
                solution: "Automated time tracking with accurate billing and invoicing"
              },
              {
                icon: Users,
                title: "Client Relationship Management",
                description: "Scattered client information affecting service quality and retention",
                solution: "Centralized client database with interaction history and preferences"
              },
              {
                icon: Calendar,
                title: "Project & Resource Management",
                description: "Poor project planning and resource allocation leading to delays",
                solution: "Integrated project management with resource optimization"
              },
              {
                icon: DollarSign,
                title: "Financial Management",
                description: "Complex billing structures and poor cash flow management",
                solution: "Automated billing with multiple pricing models and payment tracking"
              },
              {
                icon: FileText,
                title: "Document Management",
                description: "Scattered documents and poor version control",
                solution: "Centralized document management with version control and sharing"
              },
              {
                icon: Settings,
                title: "Process Standardization",
                description: "Inconsistent service delivery and quality control",
                solution: "Standardized workflows and quality management processes"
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

      {/* Core Services Features */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Complete Professional Services Platform
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Everything you need to run a successful professional services business
            </p>
          </div>

          <div className="grid gap-12">
            {[
              {
                title: "Client Relationship Management",
                description: "Comprehensive client management with project history, communication tracking, and service delivery",
                features: [
                  "Client database with contact management",
                  "Project history and service records",
                  "Communication logs and follow-ups",
                  "Client portal for self-service",
                  "Contract and agreement management",
                  "Client feedback and satisfaction tracking",
                  "Referral and lead management",
                  "Client retention analytics"
                ],
                benefits: [
                  "Improve client retention by 65%",
                  "Increase referral rates by 40%",
                  "Better client satisfaction scores",
                  "Enhanced service delivery quality"
                ]
              },
              {
                title: "Project Management",
                description: "End-to-end project management with resource allocation, timeline tracking, and deliverable management",
                features: [
                  "Project planning and milestone tracking",
                  "Resource allocation and scheduling",
                  "Task management and collaboration",
                  "Budget tracking and cost management",
                  "Time tracking and timesheet management",
                  "Deliverable management and approval",
                  "Project reporting and analytics",
                  "Risk management and issue tracking"
                ],
                benefits: [
                  "Deliver projects 30% faster",
                  "Improve resource utilization by 45%",
                  "Better project profitability",
                  "Enhanced team collaboration"
                ]
              },
              {
                title: "Time Tracking & Billing",
                description: "Accurate time tracking with flexible billing models and automated invoicing",
                features: [
                  "Multi-device time tracking",
                  "Multiple billing rate structures",
                  "Automated invoice generation",
                  "Expense tracking and reimbursement",
                  "Payment processing and tracking",
                  "Retainer and deposit management",
                  "Recurring billing automation",
                  "Financial reporting and analytics"
                ],
                benefits: [
                  "Increase billable hours by 25%",
                  "Reduce billing errors by 90%",
                  "Improve cash flow by 40%",
                  "Better revenue recognition"
                ]
              },
              {
                title: "Knowledge Management",
                description: "Centralized knowledge base with document management and collaboration tools",
                features: [
                  "Document library with version control",
                  "Knowledge base and wiki",
                  "Template and proposal management",
                  "Collaboration and sharing tools",
                  "Search and discovery features",
                  "Training and certification tracking",
                  "Best practices documentation",
                  "Client deliverable templates"
                ],
                benefits: [
                  "Reduce proposal time by 60%",
                  "Improve knowledge sharing",
                  "Better quality consistency",
                  "Enhanced team productivity"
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

      {/* Service Types */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Professional Services We Serve
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Specialized solutions for different professional service industries
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Consulting Firms",
                description: "Strategic, management, and specialized consulting services",
                features: ["Project management", "Client engagement", "Knowledge management"]
              },
              {
                title: "Legal Services",
                description: "Law firms and legal service providers",
                features: ["Case management", "Time tracking", "Document management"]
              },
              {
                title: "Accounting & Finance",
                description: "Accounting firms and financial service providers",
                features: ["Client accounting", "Tax management", "Financial reporting"]
              },
              {
                title: "Marketing Agencies",
                description: "Advertising, digital marketing, and creative agencies",
                features: ["Campaign management", "Client reporting", "Creative workflow"]
              },
              {
                title: "IT Services",
                description: "Technology consulting and IT service providers",
                features: ["Ticket management", "Service level tracking", "Technical documentation"]
              },
              {
                title: "Architecture & Design",
                description: "Architectural firms and design consultancies",
                features: ["Project visualization", "CAD integration", "Client approval process"]
              },
              {
                title: "HR Consulting",
                description: "Human resources and talent management services",
                features: ["Recruitment tracking", "Performance management", "Training coordination"]
              },
              {
                title: "Training & Education",
                description: "Corporate training and professional development services",
                features: ["Course management", "Certification tracking", "Learning analytics"]
              }
            ].map((type, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Briefcase className="text-blue-600" size={24} />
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

      {/* Services ROI */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-neutral-900 mb-6">
            Professional Services Transformation Results
          </h2>
          <p className="text-xl text-neutral-600 mb-12">
            Real improvements achieved by professional service providers using Koristu One
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-green-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-green-600 mb-2">45%</div>
              <div className="text-neutral-600">Revenue Growth</div>
              <div className="text-sm text-neutral-500 mt-2">Through improved efficiency</div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-blue-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-blue-600 mb-2">25%</div>
              <div className="text-neutral-600">More Billable Hours</div>
              <div className="text-sm text-neutral-500 mt-2">Better time tracking</div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-purple-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-purple-600 mb-2">65%</div>
              <div className="text-neutral-600">Client Retention</div>
              <div className="text-sm text-neutral-500 mt-2">Improved satisfaction</div>
            </div>
          </div>

          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-3" size={24} />
              Schedule Services Consultation
            </Button>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Service Business?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join professional service providers across India who have improved client satisfaction and profitability with Koristu One.
          </p>
          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-3" size={24} />
              Schedule Services Consultation
            </Button>
          </Link>
        </div>
      </section>

      <ExploreIndustries currentIndustry="/industries/services" />

      <Footer />
    </div>
  );
}