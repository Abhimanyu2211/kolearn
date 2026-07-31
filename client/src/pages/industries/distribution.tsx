import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Phone, CheckCircle, TrendingUp, Target, Lightbulb, Clock, Users, DollarSign, FileText, Settings, Award, Truck, Package, MapPin, Calendar, Building, ShoppingCart } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ExploreIndustries from "@/components/explore-industries";

export default function Distribution() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              Distribution & Logistics
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {" "}Management
              </span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              Optimize supply chain operations with comprehensive inventory management, 
              route optimization, and delivery tracking. Perfect for distributors, 
              logistics companies, and supply chain operators across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book-call">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
                >
                  Schedule Distribution Demo
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Distribution Challenges */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Distribution Challenges That Impact Efficiency
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Distribution companies face complex supply chain challenges that affect both service quality and profitability
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Package,
                title: "Inventory Visibility",
                description: "Poor inventory visibility across multiple warehouses and locations",
                solution: "Real-time inventory tracking with automated reorder points and alerts"
              },
              {
                icon: Truck,
                title: "Route Optimization",
                description: "Inefficient delivery routes leading to higher costs and delays",
                solution: "AI-powered route optimization with real-time traffic and delivery scheduling"
              },
              {
                icon: Clock,
                title: "Order Processing",
                description: "Manual order processing causing delays and errors",
                solution: "Automated order processing with EDI integration and workflow automation"
              },
              {
                icon: MapPin,
                title: "Shipment Tracking",
                description: "Lack of real-time visibility into shipment status and location",
                solution: "Complete shipment tracking with GPS monitoring and customer notifications"
              },
              {
                icon: Users,
                title: "Supplier Management",
                description: "Difficulty managing multiple suppliers and procurement processes",
                solution: "Integrated supplier portal with automated procurement and performance tracking"
              },
              {
                icon: DollarSign,
                title: "Cost Control",
                description: "Poor visibility into transportation costs and delivery expenses",
                solution: "Real-time cost tracking with delivery analytics and profitability reporting"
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

      {/* Core Distribution Features */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Complete Distribution Management Platform
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Everything you need to manage distribution operations efficiently
            </p>
          </div>

          <div className="grid gap-12">
            {[
              {
                title: "Multi-Location Inventory Management",
                description: "Advanced inventory management across multiple warehouses and distribution centers",
                features: [
                  "Real-time inventory tracking across all locations",
                  "Automated reorder points and replenishment",
                  "Inter-warehouse transfer management",
                  "Inventory optimization and analysis",
                  "Barcode and RFID integration",
                  "Cycle counting and physical inventory",
                  "Lot tracking and expiry management",
                  "Demand forecasting and planning"
                ],
                benefits: [
                  "Improve inventory accuracy by 95%",
                  "Reduce carrying costs by 25%",
                  "Minimize stockouts by 80%",
                  "Optimize inventory allocation"
                ]
              },
              {
                title: "Order Management & Fulfillment",
                description: "Streamlined order processing with automated fulfillment and delivery management",
                features: [
                  "Automated order capture and processing",
                  "EDI integration with customers",
                  "Pick, pack, and ship optimization",
                  "Wave planning and batch processing",
                  "Shipping carrier integration",
                  "Order tracking and notifications",
                  "Return and refund management",
                  "Customer portal and self-service"
                ],
                benefits: [
                  "Process orders 60% faster",
                  "Reduce fulfillment errors by 90%",
                  "Improve customer satisfaction",
                  "Increase order accuracy"
                ]
              },
              {
                title: "Transportation & Route Management",
                description: "Intelligent transportation management with route optimization and delivery tracking",
                features: [
                  "Dynamic route optimization",
                  "Load planning and optimization",
                  "Driver mobile app with GPS tracking",
                  "Real-time delivery notifications",
                  "Proof of delivery capture",
                  "Fleet management and maintenance",
                  "Fuel consumption tracking",
                  "Performance analytics and reporting"
                ],
                benefits: [
                  "Reduce delivery costs by 30%",
                  "Improve on-time delivery by 95%",
                  "Optimize fleet utilization",
                  "Better customer communication"
                ]
              },
              {
                title: "Supplier & Vendor Management",
                description: "Comprehensive supplier management with procurement automation and performance tracking",
                features: [
                  "Supplier portal and onboarding",
                  "Automated purchase order processing",
                  "Supplier performance monitoring",
                  "Contract management and compliance",
                  "Invoice processing and payment",
                  "Quality management and audits",
                  "Vendor scorecards and ratings",
                  "Procurement analytics and insights"
                ],
                benefits: [
                  "Improve supplier performance by 40%",
                  "Reduce procurement costs by 20%",
                  "Better supplier relationships",
                  "Streamlined procurement processes"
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

      {/* Distribution Types */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Distribution Sectors We Serve
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Specialized solutions for different distribution and logistics sectors
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Wholesale Distribution",
                description: "B2B wholesale operations and bulk distribution",
                features: ["Bulk order processing", "Tiered pricing", "Credit management"]
              },
              {
                title: "Retail Distribution",
                description: "Retail supply chain and store replenishment",
                features: ["Store-specific allocation", "Planogram management", "Promotional planning"]
              },
              {
                title: "Cold Chain Logistics",
                description: "Temperature-controlled distribution and storage",
                features: ["Temperature monitoring", "Cold storage management", "Compliance tracking"]
              },
              {
                title: "E-commerce Fulfillment",
                description: "Online order fulfillment and last-mile delivery",
                features: ["Multi-channel integration", "Same-day delivery", "Returns processing"]
              },
              {
                title: "Food & Beverage Distribution",
                description: "Specialized food distribution with safety compliance",
                features: ["FIFO management", "Expiry tracking", "Food safety compliance"]
              },
              {
                title: "Pharmaceutical Distribution",
                description: "Pharmaceutical supply chain with regulatory compliance",
                features: ["Lot tracking", "Regulatory compliance", "Cold chain management"]
              },
              {
                title: "Automotive Parts Distribution",
                description: "Automotive aftermarket and parts distribution",
                features: ["VIN decoding", "Compatibility matching", "Warranty tracking"]
              },
              {
                title: "Industrial Distribution",
                description: "Industrial supplies and equipment distribution",
                features: ["Technical specifications", "Bulk handling", "Custom packaging"]
              }
            ].map((type, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Truck className="text-blue-600" size={24} />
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

      {/* Distribution ROI */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-neutral-900 mb-6">
            Distribution Transformation Results
          </h2>
          <p className="text-xl text-neutral-600 mb-12">
            Real improvements achieved by distribution companies using Koristu One
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-green-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-green-600 mb-2">30%</div>
              <div className="text-neutral-600">Reduction in Delivery Costs</div>
              <div className="text-sm text-neutral-500 mt-2">Through route optimization</div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-blue-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-blue-600 mb-2">95%</div>
              <div className="text-neutral-600">On-Time Delivery</div>
              <div className="text-sm text-neutral-500 mt-2">Improved delivery performance</div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="text-purple-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-purple-600 mb-2">85%</div>
              <div className="text-neutral-600">Inventory Accuracy</div>
              <div className="text-sm text-neutral-500 mt-2">Better inventory management</div>
            </div>
          </div>

          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-3" size={24} />
              Schedule Distribution Consultation
            </Button>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Distribution Business?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join distribution companies across India who have improved efficiency and profitability with Koristu One.
          </p>
          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-3" size={24} />
              Schedule Distribution Consultation
            </Button>
          </Link>
        </div>
      </section>

      <ExploreIndustries currentIndustry="/industries/distribution" />

      <Footer />
    </div>
  );
}