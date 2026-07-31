import Header from "@/components/header";
import Footer from "@/components/footer";
import ExploreIndustries from "@/components/explore-industries";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Factory, 
  Settings, 
  BarChart3, 
  Package, 
  CheckCircle, 
  Target, 
  TrendingUp,
  ArrowRight,
  Phone,
  Cog,
  Zap,
  Shield,
  Clock,
  Users,
  Award,
  DollarSign
} from "lucide-react";

export default function Manufacturing() {
  return (
    <div className="min-h-screen bg-white">
      {/* SEO Meta Tags would be added here in a real implementation */}
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              Manufacturing ERP Software
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {" "}Solutions
              </span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              Transform your manufacturing operations with intelligent automation that connects every aspect of production - from raw materials to finished goods delivery. Built specifically for Indian manufacturers who need to scale efficiently while maintaining quality standards.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book-call">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
                >
                  Schedule Manufacturing Demo
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Challenges Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Common Manufacturing Challenges We Solve
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Every manufacturing business faces these critical operational challenges that directly impact profitability and growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Production Planning Chaos",
                description: "Manual scheduling leads to delays, overproduction, and missed deadlines",
                solution: "Intelligent production planning with automated scheduling based on demand forecasts and resource availability"
              },
              {
                icon: Package,
                title: "Inventory Control Issues",
                description: "Stockouts of raw materials or excess inventory tying up working capital",
                solution: "Real-time inventory tracking with automated reorder points and supplier integration"
              },
              {
                icon: Settings,
                title: "Quality Control Gaps",
                description: "Inconsistent quality leading to returns, rework, and customer dissatisfaction",
                solution: "Integrated quality management with inspection workflows and defect tracking"
              },
              {
                icon: BarChart3,
                title: "Cost Visibility Problems",
                description: "Unable to track true production costs or identify profitable products",
                solution: "Real-time cost tracking with detailed analysis by product, batch, and operation"
              },
              {
                icon: Users,
                title: "Workforce Management",
                description: "Poor visibility into labor productivity and skill allocation",
                solution: "Comprehensive workforce management with skill tracking and productivity analytics"
              },
              {
                icon: Cog,
                title: "Equipment Downtime",
                description: "Unplanned maintenance causing production delays and increased costs",
                solution: "Predictive maintenance scheduling with equipment performance monitoring"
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

      {/* Core Manufacturing Features */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Complete Manufacturing Management Suite
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Everything you need to run a modern manufacturing operation efficiently
            </p>
          </div>

          <div className="grid gap-12">
            {[
              {
                title: "Bill of Materials (BOM) Management",
                description: "Create and manage multi-level BOMs with version control and cost tracking",
                features: [
                  "Multi-level BOM creation with unlimited depth",
                  "Version control and change management",
                  "Cost roll-up calculations with real-time updates",
                  "Alternative materials and substitute management",
                  "BOM comparison and analysis tools"
                ],
                benefits: [
                  "Reduce material waste by 25%",
                  "Improve cost accuracy by 40%",
                  "Faster product development cycles",
                  "Better supplier negotiations"
                ]
              },
              {
                title: "Production Planning & Scheduling",
                description: "Intelligent scheduling that optimizes resource utilization and meets delivery commitments",
                features: [
                  "Demand-driven production planning",
                  "Capacity planning and resource allocation",
                  "Automated scheduling with constraint management",
                  "What-if scenario analysis",
                  "Integration with sales forecasting"
                ],
                benefits: [
                  "Increase on-time delivery by 35%",
                  "Reduce production costs by 20%",
                  "Optimize machine utilization",
                  "Minimize work-in-progress inventory"
                ]
              },
              {
                title: "Work Order Management",
                description: "Track production orders from start to finish with real-time monitoring",
                features: [
                  "Digital work order creation and tracking",
                  "Job card management with mobile access",
                  "Real-time progress monitoring",
                  "Material consumption tracking",
                  "Labor time and cost capture"
                ],
                benefits: [
                  "Improve production visibility by 50%",
                  "Reduce manual paperwork by 90%",
                  "Better resource allocation",
                  "Accurate job costing"
                ]
              },
              {
                title: "Quality Management",
                description: "Ensure consistent quality with automated inspection workflows and compliance tracking",
                features: [
                  "Quality control checkpoints and workflows",
                  "Inspection templates and procedures",
                  "Non-conformance tracking and reporting",
                  "Supplier quality management",
                  "Statistical process control"
                ],
                benefits: [
                  "Reduce defect rates by 60%",
                  "Improve customer satisfaction",
                  "Ensure regulatory compliance",
                  "Minimize rework and returns"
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

      {/* Manufacturing Types We Serve */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Manufacturing Types We Serve
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Specialized solutions for different manufacturing industries across India
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Automotive Parts",
                description: "Precision manufacturing with strict quality standards and just-in-time delivery",
                specialties: ["ISO/TS 16949 compliance", "Supplier portal integration", "Traceability management"]
              },
              {
                title: "Textiles & Apparel",
                description: "Fashion-forward manufacturing with seasonal planning and style management",
                specialties: ["Style and color management", "Seasonal planning", "Export documentation"]
              },
              {
                title: "Food & Beverage",
                description: "FSSAI compliant manufacturing with batch tracking and expiry management",
                specialties: ["Batch tracking", "Expiry management", "FSSAI compliance"]
              },
              {
                title: "Electronics",
                description: "High-tech manufacturing with component tracking and testing workflows",
                specialties: ["Component tracking", "Testing workflows", "RoHS compliance"]
              },
              {
                title: "Pharmaceuticals",
                description: "GMP compliant manufacturing with strict regulatory requirements",
                specialties: ["GMP compliance", "Batch genealogy", "Regulatory reporting"]
              },
              {
                title: "Chemicals",
                description: "Process manufacturing with safety compliance and formula management",
                specialties: ["Formula management", "Safety compliance", "Environmental reporting"]
              },
              {
                title: "Furniture",
                description: "Custom manufacturing with design management and finishing tracking",
                specialties: ["Design management", "Finishing tracking", "Custom orders"]
              },
              {
                title: "Packaging",
                description: "High-volume manufacturing with material optimization and customer branding",
                specialties: ["Material optimization", "Customer branding", "Volume planning"]
              }
            ].map((type, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Factory className="text-blue-600" size={24} />
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-3">{type.title}</h3>
                <p className="text-neutral-600 mb-4 text-sm">{type.description}</p>
                <div className="space-y-2">
                  {type.specialties.map((specialty, i) => (
                    <div key={i} className="flex items-center">
                      <Award className="text-green-600 mr-2" size={12} />
                      <span className="text-xs text-neutral-700">{specialty}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-neutral-900 mb-6">
            Calculate Your Manufacturing ROI
          </h2>
          <p className="text-xl text-neutral-600 mb-8">
            See how much you could save with intelligent manufacturing automation
          </p>
          
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="text-green-600" size={32} />
                </div>
                <div className="text-3xl font-bold text-green-600 mb-2">₹15L+</div>
                <div className="text-neutral-600">Average Annual Savings</div>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="text-blue-600" size={32} />
                </div>
                <div className="text-3xl font-bold text-blue-600 mb-2">35%</div>
                <div className="text-neutral-600">Productivity Improvement</div>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="text-purple-600" size={32} />
                </div>
                <div className="text-3xl font-bold text-purple-600 mb-2">6 Months</div>
                <div className="text-neutral-600">Payback Period</div>
              </div>
            </div>
          </div>

          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-3" size={24} />
              Get Your Custom ROI Analysis
            </Button>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Manufacturing Operations?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of Indian manufacturers who have already transformed their operations with Koristu One. 
            Schedule a consultation to see how we can help your business grow.
          </p>
          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-3" size={24} />
              Schedule Manufacturing Consultation
            </Button>
          </Link>
        </div>
      </section>

      <ExploreIndustries currentIndustry="/industries/manufacturing" />

      <Footer />
    </div>
  );
}