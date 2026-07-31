import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Phone, CheckCircle, TrendingUp, Target, Lightbulb, Clock, Users, DollarSign, FileText, Settings, Award, Utensils, Package, Truck, Calendar, Building, ShoppingCart } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ExploreIndustries from "@/components/explore-industries";

export default function Food() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              Food & Beverage
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {" "}Management
              </span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              Streamline food operations with comprehensive batch tracking, inventory management, 
              and compliance automation. Perfect for food manufacturers, restaurants, and 
              beverage companies across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book-call">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
                >
                  Schedule Food Industry Demo
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Food Industry Challenges */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Food Industry Challenges That Impact Safety & Profitability
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Food and beverage companies face unique challenges that affect both compliance and operational efficiency
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: FileText,
                title: "Food Safety Compliance",
                description: "Manual batch tracking and poor traceability leading to compliance violations",
                solution: "Automated batch tracking with complete traceability and compliance reporting"
              },
              {
                icon: Clock,
                title: "Perishable Inventory Management",
                description: "Difficulty managing expiry dates and reducing food waste",
                solution: "Intelligent inventory management with expiry alerts and waste reduction analytics"
              },
              {
                icon: Settings,
                title: "Recipe & Production Management",
                description: "Inconsistent recipes and inefficient production planning",
                solution: "Standardized recipe management with automated production scheduling"
              },
              {
                icon: Users,
                title: "Supplier Quality Control",
                description: "Manual supplier audits and quality certification tracking",
                solution: "Automated supplier management with quality scoring and certification tracking"
              },
              {
                icon: Truck,
                title: "Supply Chain Visibility",
                description: "Poor visibility across the supply chain from farm to table",
                solution: "End-to-end supply chain tracking with real-time visibility"
              },
              {
                icon: DollarSign,
                title: "Cost Management",
                description: "Difficulty tracking costs and profitability by product and batch",
                solution: "Real-time cost tracking with profitability analysis by product and batch"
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

      {/* Core Food Industry Features */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Complete Food & Beverage Management Platform
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Everything you need to manage food operations safely and efficiently
            </p>
          </div>

          <div className="grid gap-12">
            {[
              {
                title: "Batch Tracking & Traceability",
                description: "Complete batch tracking with full traceability from ingredients to finished products",
                features: [
                  "Automated batch creation and tracking",
                  "Ingredient lot tracking and allocation",
                  "Complete traceability from farm to table",
                  "Expiry date management and alerts",
                  "Recall management and impact analysis",
                  "Compliance reporting and documentation",
                  "Quality control checkpoints",
                  "Batch genealogy and history tracking"
                ],
                benefits: [
                  "100% compliance with food safety regulations",
                  "Reduce recall impact by 90%",
                  "Faster regulatory audits",
                  "Complete product traceability"
                ]
              },
              {
                title: "Recipe & Production Management",
                description: "Standardized recipe management with automated production planning and scheduling",
                features: [
                  "Digital recipe management and versioning",
                  "Ingredient scaling and substitution",
                  "Production planning and scheduling",
                  "Work order management and tracking",
                  "Quality control and testing workflows",
                  "Yield tracking and analysis",
                  "Equipment scheduling and maintenance",
                  "Production cost calculation"
                ],
                benefits: [
                  "Improve production efficiency by 40%",
                  "Reduce ingredient waste by 30%",
                  "Consistent product quality",
                  "Optimized production schedules"
                ]
              },
              {
                title: "Inventory & Warehouse Management",
                description: "Advanced inventory management for perishable goods with expiry tracking",
                features: [
                  "Real-time inventory tracking",
                  "Expiry date monitoring and alerts",
                  "FIFO/FEFO inventory rotation",
                  "Multi-location warehouse management",
                  "Cold chain monitoring",
                  "Automated reorder points",
                  "Waste tracking and analysis",
                  "Supplier delivery scheduling"
                ],
                benefits: [
                  "Reduce food waste by 50%",
                  "Improve inventory accuracy by 95%",
                  "Better supplier relationships",
                  "Optimized storage utilization"
                ]
              },
              {
                title: "Quality Management & Compliance",
                description: "Comprehensive quality management system with regulatory compliance automation",
                features: [
                  "Quality control testing workflows",
                  "Supplier quality management",
                  "Regulatory compliance tracking",
                  "Certificate of analysis management",
                  "Non-conformance tracking",
                  "Corrective action management",
                  "Audit trail and documentation",
                  "Regulatory reporting automation"
                ],
                benefits: [
                  "Ensure 100% regulatory compliance",
                  "Reduce quality issues by 80%",
                  "Faster supplier audits",
                  "Automated compliance reporting"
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

      {/* Food Industry Segments */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Food Industry Segments We Serve
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Specialized solutions for different food and beverage sectors
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Food Manufacturing",
                description: "Large-scale food production and processing",
                features: ["Batch tracking", "Quality control", "Production planning"]
              },
              {
                title: "Restaurants & Cafes",
                description: "Food service operations and kitchen management",
                features: ["Recipe management", "Inventory control", "Menu planning"]
              },
              {
                title: "Beverage Production",
                description: "Beverage manufacturing and bottling operations",
                features: ["Batch formulation", "Quality testing", "Packaging control"]
              },
              {
                title: "Bakeries & Confectionery",
                description: "Baked goods production and retail operations",
                features: ["Recipe scaling", "Shelf life management", "Production scheduling"]
              },
              {
                title: "Dairy Processing",
                description: "Milk and dairy product processing operations",
                features: ["Pasteurization tracking", "Cold chain management", "Quality testing"]
              },
              {
                title: "Meat Processing",
                description: "Meat and poultry processing operations",
                features: ["HACCP compliance", "Temperature monitoring", "Traceability"]
              },
              {
                title: "Organic Foods",
                description: "Organic food production and certification",
                features: ["Organic certification", "Supplier verification", "Segregation control"]
              },
              {
                title: "Food Distribution",
                description: "Food wholesale and distribution operations",
                features: ["Cold chain logistics", "Inventory rotation", "Supplier management"]
              }
            ].map((segment, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Utensils className="text-blue-600" size={24} />
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-3">{segment.title}</h3>
                <p className="text-neutral-600 mb-4 text-sm">{segment.description}</p>
                <div className="space-y-2">
                  {segment.features.map((feature, i) => (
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

      {/* Food Industry ROI */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-neutral-900 mb-6">
            Food Industry Transformation Results
          </h2>
          <p className="text-xl text-neutral-600 mb-12">
            Real improvements achieved by food companies using Koristu One
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-green-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-green-600 mb-2">50%</div>
              <div className="text-neutral-600">Reduction in Food Waste</div>
              <div className="text-sm text-neutral-500 mt-2">Through better inventory management</div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="text-blue-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
              <div className="text-neutral-600">Regulatory Compliance</div>
              <div className="text-sm text-neutral-500 mt-2">Automated compliance tracking</div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-purple-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-purple-600 mb-2">40%</div>
              <div className="text-neutral-600">Production Efficiency</div>
              <div className="text-sm text-neutral-500 mt-2">Improved operations</div>
            </div>
          </div>

          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-3" size={24} />
              Schedule Food Industry Consultation
            </Button>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Food Business?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join food companies across India who have improved safety, compliance, and profitability with Koristu One.
          </p>
          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-3" size={24} />
              Schedule Food Industry Consultation
            </Button>
          </Link>
        </div>
      </section>

      <ExploreIndustries currentIndustry="/industries/food" />

      <Footer />
    </div>
  );
}