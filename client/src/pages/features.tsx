import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  BarChart3, 
  Users, 
  Package, 
  DollarSign, 
  Zap, 
  Shield, 
  Globe, 
  TrendingUp, 
  Check,
  ArrowRight,
  Phone,
  Calculator,
  ShoppingCart,
  UserCheck,
  Warehouse,
  Factory,
  Briefcase,
  Store,
  Settings,
  Clock,
  Target,
  Database,
  FileText,
  Wrench,
  MessageSquare,
  Award,
  CreditCard,
  Truck,
  Bot,
  Brain,
  Lightbulb
} from "lucide-react";

const coreModules = [
  {
    icon: Calculator,
    title: "Accounting & Finance",
    description: "Complete financial management with multi-currency support, automated reporting, and tax compliance",
    features: [
      "General ledger with real-time updates",
      "Accounts payable and receivable management",
      "Multi-currency transactions and reporting",
      "Automated GST, VAT, and tax calculations", 
      "Bank reconciliation and cash flow management",
      "Cost center tracking and profitability analysis",
      "Financial statements and regulatory compliance",
      "Budget planning and variance analysis"
    ],
    useCases: [
      "Track every rupee entering and leaving your business",
      "Automatically generate GST returns and tax filings",
      "Monitor profitability by product, customer, or department",
      "Manage multiple bank accounts and payment methods",
      "Generate financial reports for investors and stakeholders"
    ]
  },
  {
    icon: ShoppingCart,
    title: "Sales & CRM",
    description: "End-to-end sales management from lead generation to customer retention with intelligent automation",
    features: [
      "Lead capture and qualification automation",
      "Opportunity tracking and pipeline management",
      "Customer database with interaction history",
      "Quote generation and approval workflows",
      "Sales order processing and fulfillment",
      "Customer segmentation and targeting",
      "Email marketing automation",
      "Sales analytics and forecasting"
    ],
    useCases: [
      "Never lose a lead with automated follow-up sequences",
      "Track sales performance and identify top performers",
      "Generate professional quotes in minutes",
      "Build customer loyalty with personalized communication",
      "Predict sales trends and plan inventory accordingly"
    ]
  },
  {
    icon: Package,
    title: "Inventory Management",
    description: "Real-time inventory tracking across multiple locations with automated reordering and batch management",
    features: [
      "Multi-warehouse stock tracking",
      "Serial number and batch management",
      "Automated reorder point calculations",
      "Barcode scanning and integration",
      "Stock valuation and costing methods",
      "Inventory aging and slow-moving analysis",
      "Physical stock reconciliation",
      "Supplier performance tracking"
    ],
    useCases: [
      "Never run out of stock with smart reorder alerts",
      "Track expiry dates and reduce wastage",
      "Optimize warehouse space and picking routes",
      "Identify slow-moving items and take action",
      "Maintain accurate stock levels across all locations"
    ]
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description: "Complete production management from planning to quality control with work order tracking",
    features: [
      "Bill of Materials (BOM) management",
      "Production planning and scheduling",
      "Work order creation and tracking",
      "Job card assignment and monitoring",
      "Quality control and inspection workflows",
      "Machine utilization tracking",
      "Subcontracting management",
      "Production cost analysis"
    ],
    useCases: [
      "Plan production based on sales forecasts",
      "Track raw material consumption and waste",
      "Monitor machine efficiency and downtime",
      "Ensure quality standards at every stage",
      "Manage subcontractors and outsourced work"
    ]
  },
  {
    icon: Users,
    title: "HR & Payroll",
    description: "Complete human resource management with automated payroll processing and employee self-service",
    features: [
      "Employee records and document management",
      "Attendance tracking with biometric integration",
      "Leave management and approval workflows",
      "Performance appraisals and KPI tracking",
      "Automated payroll processing",
      "Tax calculations and compliance",
      "Employee self-service portal",
      "Recruitment and onboarding"
    ],
    useCases: [
      "Automate payroll calculations and tax deductions",
      "Track employee performance and productivity",
      "Manage leaves and attendance seamlessly",
      "Handle recruitment from job posting to hiring",
      "Maintain compliance with labor laws"
    ]
  },
  {
    icon: Briefcase,
    title: "Project Management",
    description: "Track projects from initiation to completion with resource allocation and profitability analysis",
    features: [
      "Project planning and task management",
      "Time and expense tracking",
      "Resource allocation and scheduling",
      "Budget management and cost control",
      "Gantt charts and milestone tracking",
      "Document management and collaboration",
      "Progressive invoicing and billing",
      "Project profitability analysis"
    ],
    useCases: [
      "Track project progress and identify bottlenecks",
      "Monitor budget vs actual costs in real-time",
      "Allocate resources efficiently across projects",
      "Bill clients based on project milestones",
      "Analyze profitability by project or client"
    ]
  },
  {
    icon: Store,
    title: "Point of Sale (POS)",
    description: "Cloud-based retail management with multi-store support and real-time inventory synchronization",
    features: [
      "Touch-screen friendly interface",
      "Barcode scanning and product lookup",
      "Multiple payment method support",
      "Customer loyalty program integration",
      "Real-time inventory updates",
      "Shift management and cash reconciliation",
      "Print receipts and thermal printing",
      "Offline mode capability"
    ],
    useCases: [
      "Process sales quickly with barcode scanning",
      "Manage multiple stores from one dashboard",
      "Implement customer loyalty programs",
      "Handle cash, card, and digital payments",
      "Generate sales reports by store, product, or time"
    ]
  },
  {
    icon: Truck,
    title: "Procurement",
    description: "Streamlined purchasing process from supplier management to invoice processing",
    features: [
      "Supplier database and scorecard management",
      "Purchase requisition and approval workflows",
      "Purchase order creation and tracking",
      "Goods receipt and quality inspection",
      "Invoice matching and payment processing",
      "Contract management and renewals",
      "Supplier performance analytics",
      "Cost analysis and savings tracking"
    ],
    useCases: [
      "Automate purchase approvals based on rules",
      "Compare supplier prices and performance",
      "Track delivery schedules and quality metrics",
      "Manage contracts and renewal dates",
      "Analyze purchasing patterns and costs"
    ]
  }
];

const intelligentFeatures = [
  {
    icon: Bot,
    title: "Automated Workflows",
    description: "Intelligent automation that handles routine tasks and processes without human intervention",
    benefits: [
      "Automatically process orders and invoices",
      "Send payment reminders and follow-ups",
      "Update inventory levels across all channels",
      "Generate reports and alerts based on triggers",
      "Route approvals to appropriate managers"
    ]
  },
  {
    icon: Brain,
    title: "AI-Powered Insights",
    description: "Machine learning algorithms that analyze your data to provide actionable business insights",
    benefits: [
      "Predict sales trends and seasonal patterns",
      "Identify slow-moving inventory items",
      "Detect unusual transactions and potential fraud",
      "Recommend optimal pricing strategies",
      "Forecast cash flow and working capital needs"
    ]
  },
  {
    icon: MessageSquare,
    title: "Smart Communication",
    description: "Automated customer communication that maintains personal touch while scaling efficiently",
    benefits: [
      "Send personalized emails to customers",
      "Automate appointment booking and reminders",
      "Handle common customer inquiries",
      "Notify stakeholders of important updates",
      "Maintain communication logs and history"
    ]
  },
  {
    icon: Lightbulb,
    title: "Intelligent Recommendations",
    description: "Data-driven suggestions that help you make better business decisions faster",
    benefits: [
      "Suggest optimal inventory levels",
      "Recommend cross-selling opportunities",
      "Identify cost-saving opportunities",
      "Propose process improvements",
      "Highlight performance anomalies"
    ]
  }
];

export default function Features() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* SEO Optimized Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              Complete Business Management
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {" "}Features
              </span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              Koristu One combines all essential business functions into one intelligent platform. 
              From accounting to manufacturing, sales to HR - everything works together seamlessly 
              with advanced automation and AI-powered insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book-call">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
                >
                  Schedule Feature Demo
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Modules Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              8 Core Modules That Run Your Entire Business
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Each module is designed to work independently while sharing data seamlessly. 
              No more switching between different software or manual data entry.
            </p>
          </div>

          <div className="grid gap-12">
            {coreModules.map((module, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="grid lg:grid-cols-2 gap-8 p-8">
                  <div>
                    <div className="flex items-center mb-6">
                      <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mr-4">
                        <module.icon className="text-blue-600" size={32} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-neutral-900">{module.title}</h3>
                        <p className="text-neutral-600 mt-2">{module.description}</p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-lg font-bold text-neutral-800 mb-4">Key Features</h4>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {module.features.map((feature, i) => (
                          <div key={i} className="flex items-start">
                            <Check className="text-green-600 mr-2 flex-shrink-0 mt-0.5" size={16} />
                            <span className="text-neutral-700 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6">
                    <h4 className="text-lg font-bold text-blue-600 mb-4">Real-World Use Cases</h4>
                    <div className="space-y-4">
                      {module.useCases.map((useCase, i) => (
                        <div key={i} className="flex items-start">
                          <Target className="text-purple-600 mr-3 flex-shrink-0 mt-0.5" size={16} />
                          <span className="text-neutral-700">{useCase}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6 text-center">
                      <Link href="/book-call">
                        <Button 
                          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
                        >
                          <Phone className="mr-2" size={16} />
                          Discuss {module.title}
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intelligent Features Section */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Intelligent Automation That Sets Us Apart
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Beyond traditional ERP features, Koristu One uses artificial intelligence and 
              machine learning to automate complex business processes and provide predictive insights.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {intelligentFeatures.map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mr-4">
                    <feature.icon className="text-white" size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-neutral-900">{feature.title}</h3>
                    <p className="text-neutral-600 mt-2">{feature.description}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {feature.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-start">
                      <Zap className="text-blue-600 mr-3 flex-shrink-0 mt-0.5" size={16} />
                      <span className="text-neutral-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration & Customization Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Built for Integration and Customization
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Koristu One connects with your existing tools and can be customized to match 
              your unique business processes without any coding required.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Database className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-4">Data Integration</h3>
              <p className="text-neutral-600 mb-4">
                Connect with existing databases, import data from spreadsheets, and sync with external systems seamlessly.
              </p>
              <ul className="text-sm text-neutral-600 space-y-2">
                <li>• API integrations with 100+ popular tools</li>
                <li>• Data import from Excel, CSV, and databases</li>
                <li>• Real-time synchronization capabilities</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Settings className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-4">No-Code Customization</h3>
              <p className="text-neutral-600 mb-4">
                Modify workflows, create custom fields, and design reports without writing a single line of code.
              </p>
              <ul className="text-sm text-neutral-600 space-y-2">
                <li>• Visual workflow builder</li>
                <li>• Custom field creation</li>
                <li>• Drag-and-drop report designer</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="text-purple-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-4">Enterprise Security</h3>
              <p className="text-neutral-600 mb-4">
                Bank-level security with role-based access control, data encryption, and compliance certifications.
              </p>
              <ul className="text-sm text-neutral-600 space-y-2">
                <li>• SOC 2 Type II certified</li>
                <li>• Role-based permissions</li>
                <li>• 256-bit encryption</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to See These Features in Action?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Schedule a personalized demo to see how Koristu One's comprehensive features 
            can transform your business operations and drive growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book-call">
              <Button 
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
              >
                <Phone className="mr-3" size={24} />
                Schedule Feature Demo
              </Button>
            </Link>
            <Link href="/industries">
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg transition-all"
              >
                View Industry Solutions
                <ArrowRight className="ml-3" size={24} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}