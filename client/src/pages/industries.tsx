import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  Factory,
  ShoppingCart,
  Stethoscope,
  GraduationCap,
  Building,
  Briefcase,
  Truck,
  Wrench,
  Users,
  ArrowRight,
  CheckCircle,
  Phone,
  Target,
  TrendingUp,
  Zap,
  Clock,
  DollarSign,
  BarChart3,
  Shield,
  Settings,
  MessageSquare,
  Lightbulb,
} from "lucide-react";

const industries = [
  {
    id: "manufacturing",
    title: "Manufacturing",
    icon: Factory,
    description: "Complete production management from raw materials to finished goods",
    painPoints: [
      "Manual production planning leading to delays and inefficiencies",
      "Poor inventory control causing stockouts and excess inventory",
      "Lack of quality control visibility across production lines",
      "Disconnected systems creating data silos",
      "Difficulty tracking costs and profitability by product"
    ],
    solutions: [
      "Intelligent production scheduling with automated material planning",
      "Real-time inventory tracking across all warehouses and locations",
      "Integrated quality management with automated testing workflows",
      "Unified system connecting all departments and processes",
      "Advanced costing and profitability analysis by product/batch"
    ],
    benefits: [
      "40% reduction in production delays",
      "30% improvement in inventory turnover",
      "50% faster quality issue resolution",
      "25% increase in overall efficiency",
      "Real-time visibility into production costs"
    ],
    useCases: [
      "Bill of Materials (BOM) management with multi-level tracking",
      "Automated production planning and scheduling",
      "Subcontracting management with vendor coordination",
      "Quality control with inspection workflows",
      "Batch and serial number tracking for compliance"
    ]
  },
  {
    id: "retail",
    title: "Retail & E-commerce",
    icon: ShoppingCart,
    description: "Multi-channel retail operations with integrated POS and inventory",
    painPoints: [
      "Inventory discrepancies between online and physical stores",
      "Manual sales processes causing long checkout times",
      "Poor customer data management across channels",
      "Difficulty managing pricing and promotions",
      "Lack of real-time sales and inventory visibility"
    ],
    solutions: [
      "Unified inventory management across all sales channels",
      "Lightning-fast POS with barcode scanning and mobile payments",
      "Integrated customer management with loyalty programs",
      "Automated pricing and promotion management",
      "Real-time dashboard showing sales, inventory, and performance"
    ],
    benefits: [
      "95% reduction in inventory discrepancies",
      "5x faster checkout process",
      "60% increase in customer retention",
      "50% more efficient pricing management",
      "Real-time business performance visibility"
    ],
    useCases: [
      "Multi-location POS with centralized management",
      "E-commerce integration with automatic inventory sync",
      "Customer loyalty programs with points and rewards",
      "Dynamic pricing with automated promotions",
      "Comprehensive retail analytics and reporting"
    ]
  },
  {
    id: "healthcare",
    title: "Healthcare",
    icon: Stethoscope,
    description: "Complete healthcare management for hospitals, clinics, and practices",
    painPoints: [
      "Paper-based patient records causing delays and errors",
      "Inefficient appointment scheduling leading to patient dissatisfaction",
      "Complex billing and insurance claim management",
      "Poor inventory control of medical supplies",
      "Compliance challenges with healthcare regulations"
    ],
    solutions: [
      "Digital patient records with secure, instant access",
      "Automated appointment scheduling with SMS/email reminders",
      "Intelligent billing with insurance integration and claims processing",
      "Real-time medical inventory tracking with expiry management",
      "Built-in compliance features for healthcare regulations"
    ],
    benefits: [
      "80% reduction in patient wait times",
      "70% faster insurance claim processing",
      "90% improvement in appointment scheduling efficiency",
      "50% reduction in medical supply waste",
      "100% compliance with healthcare regulations"
    ],
    useCases: [
      "Electronic Medical Records (EMR) with patient history",
      "Appointment scheduling with online booking",
      "Lab management with automated result delivery",
      "Pharmacy integration with prescription management",
      "Staff scheduling and resource optimization"
    ]
  },
  {
    id: "education",
    title: "Education",
    icon: GraduationCap,
    description: "Comprehensive school and university management system",
    painPoints: [
      "Manual student record keeping causing administrative burden",
      "Inefficient fee collection and financial management",
      "Poor communication between teachers, students, and parents",
      "Time-consuming examination and grading processes",
      "Lack of visibility into student performance and progress"
    ],
    solutions: [
      "Automated student information system with digital records",
      "Streamlined fee management with online payment options",
      "Integrated communication platform for all stakeholders",
      "Digital examination management with automated grading",
      "Comprehensive analytics on student performance and trends"
    ],
    benefits: [
      "60% reduction in administrative workload",
      "90% improvement in fee collection efficiency",
      "80% better parent-teacher communication",
      "50% faster examination processing",
      "Real-time insights into student performance"
    ],
    useCases: [
      "Student admission and enrollment management",
      "Online learning platform with video conferencing",
      "Automated attendance tracking and reporting",
      "Library management with digital cataloging",
      "Hostel and transportation management"
    ]
  },
  {
    id: "construction",
    title: "Construction & Engineering",
    icon: Building,
    description: "Project-based operations with resource and cost management",
    painPoints: [
      "Poor project visibility leading to delays and cost overruns",
      "Manual resource allocation causing inefficiencies",
      "Difficulty tracking project costs and profitability",
      "Disconnected communication between teams and stakeholders",
      "Inventory management challenges across multiple sites"
    ],
    solutions: [
      "Real-time project tracking with Gantt charts and milestones",
      "Intelligent resource allocation and scheduling",
      "Automated cost tracking with budget controls and alerts",
      "Integrated communication platform for all project stakeholders",
      "Multi-site inventory management with automated procurement"
    ],
    benefits: [
      "35% reduction in project delays",
      "25% improvement in resource utilization",
      "40% better cost control and profitability",
      "60% faster project communication",
      "30% reduction in material waste"
    ],
    useCases: [
      "Project planning and timeline management",
      "Resource allocation and equipment tracking",
      "Subcontractor management and coordination",
      "Material procurement and inventory control",
      "Financial management with progress billing"
    ]
  },
  {
    id: "services",
    title: "Professional Services",
    icon: Briefcase,
    description: "Service-based businesses with project and client management",
    painPoints: [
      "Manual time tracking leading to billing inaccuracies",
      "Poor project visibility causing scope creep",
      "Difficulty managing multiple client relationships",
      "Inefficient resource allocation across projects",
      "Lack of profitability analysis by project/client"
    ],
    solutions: [
      "Automated time tracking with mobile apps and integrations",
      "Project management with task tracking and milestone monitoring",
      "Centralized client management with communication history",
      "Resource planning and allocation across multiple projects",
      "Real-time profitability analysis by project, client, and service"
    ],
    benefits: [
      "90% accuracy in time tracking and billing",
      "50% reduction in project scope creep",
      "70% improvement in client satisfaction",
      "40% better resource utilization",
      "Real-time project profitability insights"
    ],
    useCases: [
      "Project management with task and milestone tracking",
      "Client relationship management with communication logs",
      "Time and expense tracking with mobile access",
      "Automated invoicing and payment processing",
      "Resource planning and capacity management"
    ]
  },
  {
    id: "distribution",
    title: "Distribution & Logistics",
    icon: Truck,
    description: "Supply chain management with inventory and delivery optimization",
    painPoints: [
      "Poor inventory visibility across multiple warehouses",
      "Manual order processing causing delays and errors",
      "Inefficient delivery routing and scheduling",
      "Lack of real-time tracking for shipments",
      "Difficulty managing supplier relationships and procurement"
    ],
    solutions: [
      "Real-time inventory tracking across all locations",
      "Automated order processing with intelligent routing",
      "Optimized delivery scheduling with route planning",
      "Complete shipment tracking with customer notifications",
      "Integrated supplier management with automated procurement"
    ],
    benefits: [
      "85% improvement in inventory accuracy",
      "60% faster order processing",
      "30% reduction in delivery costs",
      "95% on-time delivery performance",
      "40% improvement in supplier relationships"
    ],
    useCases: [
      "Multi-warehouse inventory management",
      "Automated order fulfillment and shipping",
      "Supplier management and procurement automation",
      "Customer portal with order tracking",
      "Route optimization and delivery scheduling"
    ]
  },
  {
    id: "jewellery",
    title: "Jewellery Manufacturing & Trading",
    icon: Wrench,
    description: "End-to-end jewellery business management from procurement to retail",
    painPoints: [
      "Unaccounted gold and metal weight leakage during manufacturing",
      "Complex pricing with daily gold rate fluctuations",
      "BIS hallmarking (HUID) compliance and audit-readiness",
      "Chaotic karigar management with inconsistent wastage tracking",
      "No unified view of stock across showrooms and exhibitions"
    ],
    solutions: [
      "Gram-level metal tracking from raw material to finished goods with loss alerts",
      "Live gold/silver rate integration with dynamic pricing and stock revaluation",
      "Built-in HUID management with barcode integration and BIS compliance reports",
      "Digital karigar ledger with issue-receive workflows and wastage norms",
      "Centralized multi-location inventory with inter-branch transfer management"
    ],
    benefits: [
      "40% reduction in metal leakage and karigar wastage",
      "100% stock accuracy across purities and locations",
      "3x faster counter billing and old-gold exchange",
      "60% improvement in customer scheme collections",
      "One-click BIS hallmarking audit reports"
    ],
    useCases: [
      "Purity-wise gold, silver, and diamond inventory management",
      "Karigar job-work issue, receive, and wastage tracking",
      "Counter POS with live gold-rate pricing and old-gold exchange",
      "Customer savings schemes and advance order booking",
      "Consignment (memo) stock and wholesale trading management"
    ]
  },
  {
    id: "food",
    title: "Food & Beverage",
    icon: Wrench,
    description: "Food industry operations with batch tracking and compliance",
    painPoints: [
      "Manual batch tracking leading to compliance issues",
      "Poor inventory control of perishable goods",
      "Inefficient recipe and production management",
      "Difficulty managing supplier quality and certifications",
      "Lack of traceability for food safety compliance"
    ],
    solutions: [
      "Automated batch tracking with expiry date management",
      "Intelligent inventory control for perishable goods",
      "Recipe management with automated production planning",
      "Supplier quality management with certification tracking",
      "Complete traceability system for food safety compliance"
    ],
    benefits: [
      "100% compliance with food safety regulations",
      "50% reduction in food waste",
      "70% improvement in production efficiency",
      "90% faster supplier quality audits",
      "Real-time traceability for all products"
    ],
    useCases: [
      "Batch and lot tracking with expiry management",
      "Recipe management and production planning",
      "Quality control with inspection workflows",
      "Supplier certification and quality tracking",
      "Food safety compliance and traceability"
    ]
  }
];

export default function Industries() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              Industry-Specific
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {" "}Solutions
              </span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              Koristu One is designed to address the unique challenges of your industry. 
              Our intelligent automation understands your specific business processes and 
              delivers tailored solutions that drive real results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book-call">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
                >
                  Discuss Your Industry Needs
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Transforming Businesses Across Industries
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              See how Koristu One's intelligent automation solves real problems in your industry
            </p>
          </div>

          <div className="grid gap-8">
            {industries.map((industry, index) => (
              <div key={industry.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="grid lg:grid-cols-2 gap-8 p-6 lg:p-8">
                  <div className="lg:col-span-1">
                    <div className="flex items-center mb-6">
                      <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mr-4">
                        <industry.icon className="text-blue-600" size={32} />
                      </div>
                      <div>
                        <h3 className="text-2xl lg:text-3xl font-bold text-neutral-900">{industry.title}</h3>
                        <p className="text-neutral-600 mt-2 text-sm lg:text-base">{industry.description}</p>
                      </div>
                    </div>

                    <div className="mb-8">
                      <h4 className="text-lg lg:text-xl font-bold text-red-600 mb-4 flex items-center">
                        <Target className="mr-2" size={20} />
                        Common Pain Points
                      </h4>
                      <ul className="space-y-3">
                        {industry.painPoints.map((point, i) => (
                          <li key={i} className="flex items-start">
                            <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-neutral-700 text-sm lg:text-base">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-8">
                      <h4 className="text-lg lg:text-xl font-bold text-green-600 mb-4 flex items-center">
                        <Lightbulb className="mr-2" size={20} />
                        Our Solutions
                      </h4>
                      <ul className="space-y-3">
                        {industry.solutions.map((solution, i) => (
                          <li key={i} className="flex items-start">
                            <CheckCircle className="text-green-600 mr-3 flex-shrink-0 mt-0.5" size={16} />
                            <span className="text-neutral-700 text-sm lg:text-base">{solution}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="lg:col-span-1">
                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 h-full">
                      <div className="mb-6">
                        <h4 className="text-lg lg:text-xl font-bold text-blue-600 mb-4 flex items-center">
                          <TrendingUp className="mr-2" size={20} />
                          Expected Benefits
                        </h4>
                        <ul className="space-y-3">
                          {industry.benefits.map((benefit, i) => (
                            <li key={i} className="flex items-start">
                              <BarChart3 className="text-blue-600 mr-3 flex-shrink-0 mt-0.5" size={16} />
                              <span className="text-neutral-700 font-medium text-sm lg:text-base">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mb-6">
                        <h4 className="text-lg lg:text-xl font-bold text-purple-600 mb-4 flex items-center">
                          <Settings className="mr-2" size={20} />
                          Key Use Cases
                        </h4>
                        <ul className="space-y-3">
                          {industry.useCases.map((useCase, i) => (
                            <li key={i} className="flex items-start">
                              <Zap className="text-purple-600 mr-3 flex-shrink-0 mt-0.5" size={16} />
                              <span className="text-neutral-700 text-sm lg:text-base">{useCase}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-col gap-3 mt-6">
                        <Link href={`/industries/${industry.id}`}>
                          <Button 
                            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2 text-sm font-bold rounded-lg shadow-lg transition-all transform hover:scale-105 w-full"
                            size="sm"
                          >
                            View {industry.title} Details
                            <ArrowRight className="ml-2" size={14} />
                          </Button>
                        </Link>
                        <Link href="/book-call">
                          <Button 
                            variant="outline"
                            className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-4 py-2 text-sm font-bold rounded-lg transition-all w-full"
                            size="sm"
                          >
                            <Phone className="mr-2" size={14} />
                            Book Consultation
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Why Industry Leaders Choose Koristu One
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Our intelligent automation is built on enterprise-grade technology that scales with your business
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-4">Enterprise Security</h3>
              <p className="text-neutral-600 mb-4">
                Bank-level security with SOC 2 compliance, data encryption, and regular security audits
              </p>
              <div className="text-3xl font-bold text-blue-600">99.9%</div>
              <div className="text-sm text-neutral-500">Uptime Guarantee</div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-4">Rapid Implementation</h3>
              <p className="text-neutral-600 mb-4">
                Get up and running in weeks, not months, with our proven implementation methodology
              </p>
              <div className="text-3xl font-bold text-green-600">2-8</div>
              <div className="text-sm text-neutral-500">Weeks to Go Live</div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="text-purple-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-4">Expert Support</h3>
              <p className="text-neutral-600 mb-4">
                Dedicated industry experts who understand your business and provide ongoing support
              </p>
              <div className="text-3xl font-bold text-purple-600">24/7</div>
              <div className="text-sm text-neutral-500">Expert Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Industry Operations?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Schedule a consultation to see how Koristu One can address your specific industry challenges 
            and drive measurable results for your business.
          </p>
          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-3" size={24} />
              Schedule Your Industry Consultation
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}