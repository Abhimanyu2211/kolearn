import Header from "@/components/header";
import Footer from "@/components/footer";
import ExploreIndustries from "@/components/explore-industries";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  Gem,
  Shield,
  BarChart3,
  Package,
  CheckCircle,
  Target,
  TrendingUp,
  ArrowRight,
  Phone,
  Zap,
  Clock,
  Users,
  Award,
  DollarSign,
  Scale,
  Layers,
  FileText,
  Eye,
  Truck,
  Tag,
  Settings,
  Search,
  RefreshCw,
  Lock,
} from "lucide-react";

export default function Jewellery() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              Jewellery Manufacturing & Trading
              <span className="bg-gradient-to-r from-amber-600 to-yellow-500 bg-clip-text text-transparent">
                {" "}ERP Software
              </span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              End-to-end business management built for India's jewellery industry — from gold and
              diamond procurement to hallmarked finished goods, karigar management, and multi-showroom
              retail. Track every gram, every carat, every rupee with real-time precision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book-call">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-700 hover:to-yellow-600 text-white px-8 py-4 text-lg font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
                >
                  Schedule Jewellery Demo
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Stats Banner */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-amber-600 mb-1">₹6L Cr+</div>
              <div className="text-neutral-600 text-sm">Indian Jewellery Market Size</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-amber-600 mb-1">5M+</div>
              <div className="text-neutral-600 text-sm">Karigars Across India</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-amber-600 mb-1">30%</div>
              <div className="text-neutral-600 text-sm">Revenue Lost to Leakage</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-amber-600 mb-1">BIS 2024</div>
              <div className="text-neutral-600 text-sm">Mandatory Hallmarking</div>
            </div>
          </div>
        </div>
      </section>

      {/* Jewellery Challenges Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Challenges Every Jeweller Faces — We Solve Them All
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              From karigar fraud to gold-rate volatility, the jewellery business has unique
              complexities that generic ERPs simply cannot handle
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Scale,
                title: "Gold & Metal Weight Leakage",
                description:
                  "Unaccounted losses of precious metals during manufacturing, melting, and karigar handling",
                solution:
                  "Gram-level stock tracking from raw material issue to karigar return, with automated loss tolerance alerts and dust/scrap accounting",
              },
              {
                icon: Tag,
                title: "Complex Pricing & Gold Rate Changes",
                description:
                  "Daily gold rate fluctuations make pricing, valuation, and margin calculation extremely difficult",
                solution:
                  "Live gold/silver/platinum rate integration with automatic stock revaluation, making charges, and dynamic price-tag printing",
              },
              {
                icon: FileText,
                title: "BIS Hallmarking Compliance",
                description:
                  "Mandatory HUID tagging, hallmark tracking, and BIS audit-readiness create paperwork overload",
                solution:
                  "Built-in HUID management with barcode/QR integration, hallmark status tracking, and one-click BIS compliance reports",
              },
              {
                icon: Users,
                title: "Karigar & Artisan Management",
                description:
                  "Tracking work issued to multiple karigars, their metal consumption, wastage, and labour charges is chaotic",
                solution:
                  "Digital karigar ledger with issue-receive workflows, wastage norms, labour rate masters, and automated settlement",
              },
              {
                icon: Eye,
                title: "Multi-Showroom Visibility",
                description:
                  "No unified view of stock across showrooms, warehouses, and exhibitions — leading to dead stock and missed sales",
                solution:
                  "Centralized inventory across all locations with inter-branch transfers, exhibition stock tracking, and real-time availability",
              },
              {
                icon: Lock,
                title: "Loan & Hypothecation Tracking",
                description:
                  "Managing gold loans from banks, pledged stock, and interest calculations on borrowed metal is error-prone",
                solution:
                  "Complete gold loan module with metal-wise hypothecation tracking, interest accrual, and bank reconciliation",
              },
            ].map((challenge, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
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

      {/* Core Features */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Complete Jewellery Business Management Suite
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Purpose-built modules that cover every process in jewellery manufacturing, wholesale,
              and retail
            </p>
          </div>

          <div className="grid gap-12">
            {[
              {
                title: "Metal & Stone Inventory Management",
                description:
                  "Track gold, silver, platinum, diamonds, and gemstones with purity-wise, lot-wise, and weight-wise precision",
                features: [
                  "Purity-wise stock tracking (24K, 22K, 18K, 14K) with fine gold conversion",
                  "Diamond inventory by 4C grading (Carat, Cut, Clarity, Colour) and certification",
                  "Lot-based stone management with individual stone tracking for high-value pieces",
                  "Dust, scrap, and sweep collection accounting with refinery reconciliation",
                  "Opening stock migration with full purity and weight breakdown",
                ],
                benefits: [
                  "Reduce metal leakage by up to 40%",
                  "100% stock accuracy across all purities",
                  "Instant valuation at live metal rates",
                  "Audit-ready reports for every gram",
                ],
              },
              {
                title: "Manufacturing & Job Work (Karigar Module)",
                description:
                  "End-to-end production management from design to polished piece, with full karigar accountability",
                features: [
                  "Design & CAD file management with BOM (Bill of Materials) per design",
                  "Metal and stone issue to karigars with digital acknowledgement",
                  "Wastage norms per karigar, per product type with automatic alerts on excess",
                  "Work-in-progress (WIP) tracking across stages: casting, setting, polishing, rhodium",
                  "Labour cost calculation — per-gram, per-piece, or per-design basis",
                ],
                benefits: [
                  "Cut manufacturing losses by 35%",
                  "2x faster production cycle tracking",
                  "Transparent karigar performance reviews",
                  "Accurate per-piece costing for better margins",
                ],
              },
              {
                title: "Retail & Showroom POS",
                description:
                  "Sell across counters, exhibitions, and online with a unified billing and CRM system",
                features: [
                  "Counter-wise sales with dynamic gold-rate pricing at billing time",
                  "Old gold / exchange purchase with purity testing and instant valuation",
                  "Customer order booking with advance payment tracking and delivery scheduling",
                  "Scheme management — Gold savings, EMI, and chit-fund style monthly deposits",
                  "Tag & barcode printing with HUID, weight, making charges, and stone details",
                ],
                benefits: [
                  "3x faster billing process",
                  "Zero pricing errors at the counter",
                  "60% improvement in customer retention via schemes",
                  "Seamless old-gold exchange workflow",
                ],
              },
              {
                title: "Trading & Wholesale Management",
                description:
                  "Manage B2B operations with approval-based processes, party-wise pricing, and consignment tracking",
                features: [
                  "Party-wise and broker-wise trading ledger with outstanding tracking",
                  "Consignment / Memo stock management (stock sent on approval)",
                  "Purchase and sales in metal weight with automatic rate-difference adjustment",
                  "Import documentation for rough diamonds, gold dore bars, and bullion",
                  "Broker commission calculation and TDS management",
                ],
                benefits: [
                  "50% faster deal closures",
                  "Complete consignment visibility",
                  "Accurate party-wise profit & loss",
                  "Simplified import compliance",
                ],
              },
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
                          <CheckCircle
                            className="text-green-600 mr-3 flex-shrink-0 mt-0.5"
                            size={16}
                          />
                          <span className="text-neutral-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6">
                    <h4 className="text-lg font-bold text-amber-600 mb-4">Expected Benefits</h4>
                    <div className="space-y-3">
                      {feature.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-start">
                          <TrendingUp
                            className="text-green-600 mr-3 flex-shrink-0 mt-0.5"
                            size={16}
                          />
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

      {/* Compliance & Regulatory Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Built-In Compliance for India's Jewellery Regulations
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Stay audit-ready with automatic compliance for BIS hallmarking, GST, and
              income tax requirements specific to the gems & jewellery sector
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "BIS Hallmarking",
                description:
                  "Mandatory HUID tracking, hallmark centre coordination, and piece-level purity records",
                highlights: [
                  "HUID barcode integration",
                  "Hallmark status dashboard",
                  "BIS audit-ready reports",
                ],
              },
              {
                title: "GST for Jewellery",
                description:
                  "Handles 3% GST on gold, 5% on making charges, reverse charge on unregistered purchases",
                highlights: [
                  "HSN-wise tax mapping",
                  "Auto e-invoice generation",
                  "GSTR-1 / GSTR-3B filing data",
                ],
              },
              {
                title: "Income Tax & TCS",
                description:
                  "Automatic TCS collection on cash sales above ₹2L, PAN verification, and Section 206C compliance",
                highlights: [
                  "TCS auto-calculation",
                  "PAN-linked customer master",
                  "Form 27EQ data export",
                ],
              },
              {
                title: "Customs & Import Duty",
                description:
                  "Rough diamond and gold bullion import tracking with duty calculation and DGFT compliance",
                highlights: [
                  "Import duty computation",
                  "DGFT license tracking",
                  "Foreign trade documentation",
                ],
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="bg-amber-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Shield className="text-amber-600" size={24} />
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-3">{item.title}</h3>
                <p className="text-neutral-600 mb-4 text-sm">{item.description}</p>
                <div className="space-y-2">
                  {item.highlights.map((hl, i) => (
                    <div key={i} className="flex items-center">
                      <Award className="text-green-600 mr-2" size={12} />
                      <span className="text-xs text-neutral-700">{hl}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Jewellery Business Types */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Built for Every Type of Jewellery Business
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Whether you're a single-store retailer or a multi-city manufacturer-cum-trader,
              Koristu One adapts to your exact workflow
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Gold & Diamond Retailers",
                description:
                  "Showroom management with counter billing, old gold exchange, and customer schemes",
                specialties: [
                  "Multi-counter POS billing",
                  "Customer savings schemes",
                  "Exhibition & pop-up sales",
                ],
              },
              {
                title: "Manufacturers & Karigars",
                description:
                  "Full production lifecycle from metal issue to finished piece with wastage control",
                specialties: [
                  "Karigar ledger management",
                  "WIP stage tracking",
                  "Per-piece cost analysis",
                ],
              },
              {
                title: "Bullion & Metal Traders",
                description:
                  "Bulk metal trading with rate-locked deals, party ledgers, and delivery management",
                specialties: [
                  "Rate-lock deal booking",
                  "Weight-based accounting",
                  "Delivery & settlement tracking",
                ],
              },
              {
                title: "Diamond & Gemstone Houses",
                description:
                  "Stone-level inventory with grading, certification, and memo/consignment management",
                specialties: [
                  "4C diamond grading",
                  "GIA / IGI cert. linking",
                  "Memo & approval tracking",
                ],
              },
              {
                title: "Wholesale Distributors",
                description:
                  "B2B operations with party-wise pricing, broker management, and credit control",
                specialties: [
                  "Party-wise rate cards",
                  "Broker commission mgmt",
                  "Credit limit enforcement",
                ],
              },
              {
                title: "Chain Store / Franchise",
                description:
                  "Multi-location operations with centralized purchasing, pricing, and reporting",
                specialties: [
                  "Central purchase control",
                  "Franchise stock transfers",
                  "Consolidated MIS reports",
                ],
              },
              {
                title: "Online Jewellery Brands",
                description:
                  "E-commerce integration with virtual try-on support, COD, and return management",
                specialties: [
                  "E-commerce sync (Shopify etc.)",
                  "Order & returns tracking",
                  "Pincode-wise delivery",
                ],
              },
              {
                title: "Temple & Custom Jewellery",
                description:
                  "Made-to-order workflows with customer design approvals and milestone tracking",
                specialties: [
                  "Custom order management",
                  "Design approval workflow",
                  "Milestone-based billing",
                ],
              },
            ].map((type, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="bg-amber-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Gem className="text-amber-600" size={24} />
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

      {/* Workflow Diagram Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              How Koristu One Connects Your Entire Jewellery Workflow
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              From procurement to sale — one unified system replaces scattered Excel sheets,
              tally entries, and paper registers
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                step: "1",
                title: "Procure",
                icon: Package,
                items: ["Buy gold / diamonds", "Record purity & weight", "Update metal stock"],
              },
              {
                step: "2",
                title: "Manufacture",
                icon: Settings,
                items: ["Issue to karigar", "Track WIP stages", "Receive finished goods"],
              },
              {
                step: "3",
                title: "Hallmark",
                icon: Shield,
                items: ["Send to BIS centre", "Link HUID to piece", "Update inventory"],
              },
              {
                step: "4",
                title: "Sell",
                icon: DollarSign,
                items: ["Counter / online sale", "Old gold exchange", "Customer schemes"],
              },
              {
                step: "5",
                title: "Analyse",
                icon: BarChart3,
                items: ["Profit per piece", "Karigar performance", "Stock ageing reports"],
              },
            ].map((phase, index) => (
              <div key={index} className="relative">
                <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-6 text-center h-full">
                  <div className="bg-amber-600 text-white w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-lg">
                    {phase.step}
                  </div>
                  <phase.icon className="text-amber-600 mx-auto mb-3" size={28} />
                  <h3 className="text-lg font-bold text-neutral-900 mb-3">{phase.title}</h3>
                  <ul className="space-y-2 text-sm text-neutral-600">
                    {phase.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                {index < 4 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <ArrowRight className="text-amber-400" size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-yellow-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-neutral-900 mb-6">
            Calculate Your Jewellery Business ROI
          </h2>
          <p className="text-xl text-neutral-600 mb-8">
            See how much you could save by digitising your jewellery operations
          </p>

          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="text-green-600" size={32} />
                </div>
                <div className="text-3xl font-bold text-green-600 mb-2">₹25L+</div>
                <div className="text-neutral-600 text-sm">Average Annual Savings</div>
              </div>
              <div className="text-center">
                <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Scale className="text-amber-600" size={32} />
                </div>
                <div className="text-3xl font-bold text-amber-600 mb-2">40%</div>
                <div className="text-neutral-600 text-sm">Metal Leakage Reduction</div>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="text-blue-600" size={32} />
                </div>
                <div className="text-3xl font-bold text-blue-600 mb-2">3x</div>
                <div className="text-neutral-600 text-sm">Faster Billing & Invoicing</div>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="text-purple-600" size={32} />
                </div>
                <div className="text-3xl font-bold text-purple-600 mb-2">4 Months</div>
                <div className="text-neutral-600 text-sm">Payback Period</div>
              </div>
            </div>
          </div>

          <Link href="/book-call">
            <Button
              size="lg"
              className="bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-700 hover:to-yellow-600 text-white px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-3" size={24} />
              Get Your Custom ROI Analysis
            </Button>
          </Link>
        </div>
      </section>

      {/* Testimonial / Social Proof */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Trusted by Jewellers Across India
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              From Zaveri Bazaar to Thrissur, jewellery businesses rely on Koristu One to run
              their day-to-day operations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "We were losing almost 2 grams per week in unaccounted karigar wastage. After Koristu, every milligram is tracked. Our annual savings exceed ₹20 lakhs.",
                name: "Rajesh Mehta",
                role: "Owner, Mehta Gold House — Mumbai",
              },
              {
                quote:
                  "BIS hallmarking compliance used to be a nightmare. Now HUID tracking is automatic, and we generate audit reports in one click before any BIS inspection.",
                name: "Sunita Agarwal",
                role: "Director, Shree Jewellers — Jaipur",
              },
              {
                quote:
                  "Managing 4 showrooms and 80+ karigars on Excel was impossible. Koristu gave us a single dashboard view. Our customer scheme collections are up 45%.",
                name: "Deepak Choudhary",
                role: "MD, DC Gold & Diamonds — Hyderabad",
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8">
                <div className="text-amber-500 mb-4">★★★★★</div>
                <p className="text-neutral-700 mb-6 italic">"{testimonial.quote}"</p>
                <div>
                  <div className="font-bold text-neutral-900">{testimonial.name}</div>
                  <div className="text-sm text-neutral-500">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-600 to-yellow-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Digitise Your Jewellery Business?
          </h2>
          <p className="text-xl text-amber-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of Indian jewellers who have moved from scattered registers and
            Excel files to a single, powerful platform. Schedule a personalised demo today.
          </p>
          <Link href="/book-call">
            <Button
              size="lg"
              className="bg-white text-amber-700 hover:bg-amber-50 px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-3" size={24} />
              Schedule Jewellery Consultation
            </Button>
          </Link>
        </div>
      </section>

      <ExploreIndustries currentIndustry="/industries/jewellery" />

      <Footer />
    </div>
  );
}
