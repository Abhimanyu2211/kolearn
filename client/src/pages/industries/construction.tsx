import Header from "@/components/header";
import Footer from "@/components/footer";
import ExploreIndustries from "@/components/explore-industries";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  HardHat, 
  Building, 
  Truck, 
  Calendar, 
  CheckCircle, 
  Target, 
  TrendingUp,
  ArrowRight,
  Phone,
  Clock,
  DollarSign,
  Award,
  FileText,
  Settings,
  Users
} from "lucide-react";

export default function Construction() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              Construction & Engineering
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {" "}Management
              </span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              Manage construction projects from planning to completion with comprehensive 
              project tracking, resource management, and cost control. Perfect for 
              construction companies and contractors across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book-call">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
                >
                  Schedule Construction Demo
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Construction Challenges */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Construction Challenges That Impact Profitability
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Construction companies face complex project management challenges that affect both timeline and budget
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Calendar,
                title: "Project Delays",
                description: "Poor planning and coordination leading to missed deadlines and cost overruns",
                solution: "Intelligent project scheduling with resource optimization and milestone tracking"
              },
              {
                icon: DollarSign,
                title: "Budget Overruns",
                description: "Lack of real-time cost tracking and budget control mechanisms",
                solution: "Real-time budget tracking with automated alerts and variance analysis"
              },
              {
                icon: Truck,
                title: "Material Management",
                description: "Inefficient material procurement and inventory management",
                solution: "Automated material planning with supplier integration and delivery tracking"
              },
              {
                icon: Users,
                title: "Workforce Coordination",
                description: "Difficulty managing multiple teams and subcontractors",
                solution: "Comprehensive workforce management with performance tracking"
              },
              {
                icon: FileText,
                title: "Documentation Issues",
                description: "Poor documentation and compliance management",
                solution: "Digital document management with automated compliance tracking"
              },
              {
                icon: Settings,
                title: "Equipment Management",
                description: "Inefficient equipment allocation and maintenance scheduling",
                solution: "Equipment tracking with maintenance scheduling and utilization monitoring"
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

      {/* Core Construction Features */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Complete Construction Management Suite
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Everything you need to manage construction projects efficiently from start to finish
            </p>
          </div>

          <div className="grid gap-12">
            {[
              {
                title: "Project Management",
                description: "Comprehensive project planning, scheduling, and monitoring with real-time updates",
                features: [
                  "Project planning with Gantt charts and milestones",
                  "Resource allocation and scheduling",
                  "Progress tracking with photo updates",
                  "Budget management and cost control",
                  "Change order management",
                  "Risk management and mitigation",
                  "Quality control and inspections",
                  "Project reporting and analytics"
                ],
                benefits: [
                  "Reduce project delays by 40%",
                  "Improve budget accuracy by 60%",
                  "Better resource utilization",
                  "Enhanced project visibility"
                ]
              },
              {
                title: "Subcontractor Management",
                description: "Streamlined subcontractor coordination, performance tracking, and payment management",
                features: [
                  "Subcontractor database and qualification",
                  "Work order creation and tracking",
                  "Performance monitoring and ratings",
                  "Payment schedule management",
                  "Compliance and certification tracking",
                  "Communication and coordination tools",
                  "Insurance and bond management",
                  "Dispute resolution tracking"
                ],
                benefits: [
                  "Improve subcontractor performance by 50%",
                  "Reduce payment disputes by 70%",
                  "Better compliance management",
                  "Enhanced coordination efficiency"
                ]
              },
              {
                title: "Material & Equipment Management",
                description: "Complete material procurement, inventory management, and equipment tracking",
                features: [
                  "Material takeoff and quantity estimation",
                  "Supplier management and procurement",
                  "Inventory tracking across job sites",
                  "Equipment allocation and scheduling",
                  "Maintenance scheduling and tracking",
                  "Cost tracking and analysis",
                  "Delivery scheduling and coordination",
                  "Waste management and reporting"
                ],
                benefits: [
                  "Reduce material waste by 25%",
                  "Optimize equipment utilization by 35%",
                  "Improve procurement efficiency",
                  "Better cost control"
                ]
              },
              {
                title: "Financial Management",
                description: "Complete financial operations including job costing, billing, and financial reporting",
                features: [
                  "Job costing and budget tracking",
                  "Progress billing and invoicing",
                  "Cash flow management and forecasting",
                  "Change order cost tracking",
                  "Payroll and labor cost management",
                  "Financial reporting and analytics",
                  "Tax compliance and filing",
                  "Profitability analysis by project"
                ],
                benefits: [
                  "Improve profitability by 30%",
                  "Reduce billing errors by 85%",
                  "Better cash flow management",
                  "Enhanced financial visibility"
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

      {/* Construction Types */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Construction Sectors We Serve
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Specialized solutions for different construction industry segments
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Residential Construction",
                description: "Home building and residential development projects",
                features: ["Custom home management", "Development tracking", "Homeowner communication"]
              },
              {
                title: "Commercial Construction",
                description: "Office buildings, retail spaces, and commercial facilities",
                features: ["Complex project management", "Multi-stakeholder coordination", "Tenant coordination"]
              },
              {
                title: "Industrial Construction",
                description: "Manufacturing facilities, warehouses, and industrial complexes",
                features: ["Specialized equipment tracking", "Safety compliance", "Industrial specifications"]
              },
              {
                title: "Infrastructure Projects",
                description: "Roads, bridges, and public infrastructure development",
                features: ["Government compliance", "Environmental tracking", "Public coordination"]
              },
              {
                title: "Renovation & Remodeling",
                description: "Building renovations and improvement projects",
                features: ["Existing structure assessment", "Phased construction", "Minimal disruption planning"]
              },
              {
                title: "Civil Engineering",
                description: "Water systems, utilities, and civil infrastructure",
                features: ["Engineering specifications", "Utility coordination", "Environmental compliance"]
              },
              {
                title: "Green Building",
                description: "Sustainable and eco-friendly construction projects",
                features: ["LEED tracking", "Sustainability metrics", "Green material management"]
              },
              {
                title: "Heavy Construction",
                description: "Large-scale infrastructure and heavy civil projects",
                features: ["Heavy equipment management", "Large team coordination", "Complex logistics"]
              }
            ].map((type, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <HardHat className="text-blue-600" size={24} />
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

      {/* Construction ROI */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-neutral-900 mb-6">
            Construction Transformation Results
          </h2>
          <p className="text-xl text-neutral-600 mb-12">
            Real improvements achieved by construction companies using Koristu One
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-green-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-green-600 mb-2">35%</div>
              <div className="text-neutral-600">Profitability Increase</div>
              <div className="text-sm text-neutral-500 mt-2">Through better project management</div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-blue-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-blue-600 mb-2">40%</div>
              <div className="text-neutral-600">Reduced Project Delays</div>
              <div className="text-sm text-neutral-500 mt-2">Better planning and coordination</div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="text-purple-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-purple-600 mb-2">60%</div>
              <div className="text-neutral-600">Better Budget Control</div>
              <div className="text-sm text-neutral-500 mt-2">Improved cost tracking</div>
            </div>
          </div>

          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-3" size={24} />
              Schedule Construction Consultation
            </Button>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Construction Business?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join construction companies across India who have improved project delivery and profitability with Koristu One.
          </p>
          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-3" size={24} />
              Schedule Construction Consultation
            </Button>
          </Link>
        </div>
      </section>

      <ExploreIndustries currentIndustry="/industries/construction" />

      <Footer />
    </div>
  );
}