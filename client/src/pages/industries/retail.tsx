import Header from "@/components/header";
import Footer from "@/components/footer";
import ExploreIndustries from "@/components/explore-industries";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  ShoppingCart, 
  Store, 
  BarChart3, 
  Package, 
  CheckCircle, 
  Target, 
  TrendingUp,
  ArrowRight,
  Phone,
  Smartphone,
  Users,
  CreditCard,
  Clock,
  DollarSign,
  Award,
  Zap
} from "lucide-react";

export default function Retail() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              Retail ERP Software
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {" "}Solutions
              </span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              Unify your retail operations across all channels with intelligent inventory management, 
              customer analytics, and seamless POS integration. Perfect for Indian retailers looking 
              to scale from single stores to multi-location chains.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book-call">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
                >
                  Schedule Retail Demo
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Retail Challenges */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Retail Challenges That Impact Your Bottom Line
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Modern retail faces unique challenges that require intelligent solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Package,
                title: "Inventory Discrepancies",
                description: "Stock differences between online and offline channels leading to overselling or stockouts",
                impact: "Lost sales worth ₹2-5L monthly",
                solution: "Unified inventory management with real-time synchronization across all channels"
              },
              {
                icon: Users,
                title: "Customer Data Scattered",
                description: "Customer information spread across multiple systems making personalization impossible",
                impact: "40% lower customer retention",
                solution: "Centralized customer database with purchase history and preference tracking"
              },
              {
                icon: CreditCard,
                title: "Payment Processing Issues",
                description: "Multiple payment gateways without proper reconciliation and reporting",
                impact: "Hours of manual reconciliation",
                solution: "Integrated payment processing with automatic reconciliation and reporting"
              },
              {
                icon: BarChart3,
                title: "Poor Sales Analytics",
                description: "Limited visibility into sales trends, bestsellers, and seasonal patterns",
                impact: "Missed opportunities worth 25%",
                solution: "Advanced analytics dashboard with trend analysis and forecasting"
              },
              {
                icon: Store,
                title: "Multi-Location Management",
                description: "Difficulty managing inventory, staff, and performance across multiple stores",
                impact: "Operational inefficiencies",
                solution: "Centralized management with location-specific dashboards and controls"
              },
              {
                icon: Smartphone,
                title: "Omnichannel Gaps",
                description: "Disconnected online and offline experiences affecting customer satisfaction",
                impact: "Lower customer lifetime value",
                solution: "Seamless omnichannel platform with unified customer experience"
              }
            ].map((challenge, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <challenge.icon className="text-red-600" size={32} />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-4">{challenge.title}</h3>
                <p className="text-neutral-600 mb-4">{challenge.description}</p>
                <div className="bg-red-50 p-4 rounded-lg mb-4">
                  <p className="text-sm text-red-700 font-medium">Business Impact:</p>
                  <p className="text-sm text-red-600">{challenge.impact}</p>
                </div>
                <div className="border-t pt-4">
                  <p className="text-sm text-green-700 font-medium">Our Solution:</p>
                  <p className="text-sm text-neutral-700">{challenge.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Retail Features */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Complete Retail Management Platform
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Everything you need to run a successful retail business
            </p>
          </div>

          <div className="grid gap-12">
            {[
              {
                title: "Point of Sale (POS) System",
                description: "Fast, reliable, and feature-rich POS system that works online and offline",
                features: [
                  "Touch-screen interface optimized for speed",
                  "Barcode scanning with instant product lookup",
                  "Multiple payment methods (cash, card, UPI, wallets)",
                  "Customer loyalty program integration",
                  "Real-time inventory updates",
                  "Thermal receipt printing",
                  "Offline mode for uninterrupted sales",
                  "Multi-currency support for international customers"
                ],
                benefits: [
                  "5x faster checkout process",
                  "99.9% uptime guarantee",
                  "Seamless customer experience",
                  "Reduced training time for staff"
                ]
              },
              {
                title: "Inventory Management",
                description: "Advanced inventory control with real-time tracking and automated reordering",
                features: [
                  "Multi-location inventory tracking",
                  "Automated reorder point calculations",
                  "Supplier integration and management",
                  "Batch and serial number tracking",
                  "Expiry date management",
                  "Stock movement analysis",
                  "Inventory valuation methods (FIFO, LIFO, Weighted Average)",
                  "Dead stock identification and alerts"
                ],
                benefits: [
                  "Reduce stockouts by 90%",
                  "Decrease excess inventory by 40%",
                  "Improve cash flow",
                  "Better supplier relationships"
                ]
              },
              {
                title: "Customer Relationship Management",
                description: "Build lasting customer relationships with comprehensive CRM tools",
                features: [
                  "Customer database with purchase history",
                  "Loyalty program management",
                  "Customer segmentation and targeting",
                  "Personalized marketing campaigns",
                  "Customer feedback collection",
                  "Birthday and anniversary reminders",
                  "SMS and email marketing automation",
                  "Customer lifetime value analytics"
                ],
                benefits: [
                  "Increase customer retention by 60%",
                  "Boost average order value by 35%",
                  "Improve customer satisfaction",
                  "Higher repeat purchase rates"
                ]
              },
              {
                title: "E-commerce Integration",
                description: "Seamlessly connect your online and offline stores",
                features: [
                  "Website integration with inventory sync",
                  "Multi-marketplace management (Amazon, Flipkart, etc.)",
                  "Order fulfillment automation",
                  "Pricing synchronization",
                  "Customer data unification",
                  "Unified reporting across channels",
                  "Mobile app integration",
                  "Social media selling tools"
                ],
                benefits: [
                  "Unified customer experience",
                  "Reduced manual work by 80%",
                  "Increased online sales",
                  "Better inventory accuracy"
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

      {/* Retail Types */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Retail Formats We Serve
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Specialized solutions for different retail business models
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Fashion & Apparel",
                description: "Size, color, and style management with seasonal planning",
                features: ["Size matrix management", "Style and color tracking", "Seasonal inventory planning"]
              },
              {
                title: "Electronics & Gadgets",
                description: "Serial number tracking with warranty management",
                features: ["Serial number tracking", "Warranty management", "Trade-in programs"]
              },
              {
                title: "Grocery & FMCG",
                description: "Expiry date management with batch tracking",
                features: ["Expiry date tracking", "Batch management", "Supplier integration"]
              },
              {
                title: "Jewelry & Luxury",
                description: "High-value item tracking with certification management",
                features: ["Certificate management", "High-value tracking", "Insurance integration"]
              },
              {
                title: "Home & Furniture",
                description: "Large item management with delivery scheduling",
                features: ["Delivery scheduling", "Assembly tracking", "Custom orders"]
              },
              {
                title: "Sports & Fitness",
                description: "Equipment rental and membership management",
                features: ["Equipment rental", "Membership management", "Service scheduling"]
              },
              {
                title: "Beauty & Wellness",
                description: "Appointment booking with service management",
                features: ["Appointment booking", "Service management", "Staff scheduling"]
              },
              {
                title: "Books & Stationery",
                description: "Author and publisher management with educational discounts",
                features: ["Author management", "Publisher tracking", "Educational discounts"]
              }
            ].map((type, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Store className="text-blue-600" size={24} />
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

      {/* Success Metrics */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-neutral-900 mb-6">
            Retail Success Stories
          </h2>
          <p className="text-xl text-neutral-600 mb-12">
            Real results from Indian retailers using Koristu One
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-green-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-green-600 mb-2">45%</div>
              <div className="text-neutral-600">Increase in Sales</div>
              <div className="text-sm text-neutral-500 mt-2">Average across 200+ stores</div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-blue-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-blue-600 mb-2">70%</div>
              <div className="text-neutral-600">Time Savings</div>
              <div className="text-sm text-neutral-500 mt-2">In daily operations</div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="text-purple-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-purple-600 mb-2">₹8L</div>
              <div className="text-neutral-600">Average Monthly Savings</div>
              <div className="text-sm text-neutral-500 mt-2">From improved efficiency</div>
            </div>
          </div>

          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-3" size={24} />
              Schedule Your Retail Consultation
            </Button>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Retail Business?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of Indian retailers who have already digitized their operations with Koristu One. 
            From single stores to multi-location chains, we have the perfect solution for your business.
          </p>
          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-3" size={24} />
              Start Your Retail Transformation
            </Button>
          </Link>
        </div>
      </section>

      <ExploreIndustries currentIndustry="/industries/retail" />

      <Footer />
    </div>
  );
}