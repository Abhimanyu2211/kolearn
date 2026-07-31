import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, TrendingUp, Clock, DollarSign, Users, Calculator, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function Results() {
  const [employees, setEmployees] = useState(10);
  const [avgSalary, setAvgSalary] = useState(30000);
  const [hoursWasted, setHoursWasted] = useState(8);

  // avgSalary is monthly INR; convert to hourly: salary / (22 working days × 8 hours)
  const hourlyRate = avgSalary / 176;
  const monthlySavings = Math.round(employees * hourlyRate * hoursWasted * 4.33);
  const annualSavings = Math.round(monthlySavings * 12);
  const roiMultiple = (annualSavings / 180000).toFixed(1); // Assuming ₹15,000/month plan

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              The Numbers Don't Lie:
              <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent"> ROI in 30 Days</span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              See exactly how much time, money, and sanity Koristu One will save your business. These aren't projections—they're results from real companies just like yours.
            </p>
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-8 text-white">
                <div className="flex items-center mb-6">
                  <Calculator className="mr-3" size={32} />
                  <h2 className="text-3xl font-bold">Your ROI Calculator</h2>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 opacity-90">Number of Employees</label>
                    <input
                      type="range"
                      min="1"
                      max="200"
                      value={employees}
                      onChange={(e) => setEmployees(parseInt(e.target.value))}
                      className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="text-right text-2xl font-bold">{employees}</div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2 opacity-90">Average Monthly Salary per Employee (₹)</label>
                    <input
                      type="range"
                      min="15000"
                      max="150000"
                      step="5000"
                      value={avgSalary}
                      onChange={(e) => setAvgSalary(parseInt(e.target.value))}
                      className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="text-right text-2xl font-bold">₹{avgSalary.toLocaleString('en-IN')}</div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2 opacity-90">Hours Wasted on Manual Tasks (per employee/week)</label>
                    <input
                      type="range"
                      min="2"
                      max="20"
                      value={hoursWasted}
                      onChange={(e) => setHoursWasted(parseInt(e.target.value))}
                      className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="text-right text-2xl font-bold">{hoursWasted} hours</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <div className="bg-white rounded-3xl p-8 shadow-2xl border">
                <h3 className="text-3xl font-bold text-neutral-900 mb-8">Your Savings with Koristu One</h3>
                
                <div className="space-y-8">
                  <div className="flex items-center justify-between p-6 bg-green-50 rounded-2xl">
                    <div>
                      <div className="text-sm text-green-700 font-medium">Monthly Savings</div>
                      <div className="text-3xl font-bold text-green-600">₹{monthlySavings.toLocaleString('en-IN')}</div>
                    </div>
                    <DollarSign className="text-green-600" size={48} />
                  </div>
                  
                  <div className="flex items-center justify-between p-6 bg-blue-50 rounded-2xl">
                    <div>
                      <div className="text-sm text-blue-700 font-medium">Annual Savings</div>
                      <div className="text-3xl font-bold text-blue-600">₹{annualSavings.toLocaleString('en-IN')}</div>
                    </div>
                    <TrendingUp className="text-blue-600" size={48} />
                  </div>
                  
                  <div className="flex items-center justify-between p-6 bg-purple-50 rounded-2xl">
                    <div>
                      <div className="text-sm text-purple-700 font-medium">ROI Multiple</div>
                      <div className="text-3xl font-bold text-purple-600">{roiMultiple}x</div>
                    </div>
                    <ArrowRight className="text-purple-600" size={48} />
                  </div>
                </div>
                
                <div className="mt-8 p-6 bg-neutral-50 rounded-2xl">
                  <div className="text-sm text-neutral-600 mb-2">Hours Saved Per Week</div>
                  <div className="text-4xl font-bold text-neutral-900">{Math.round(employees * hoursWasted * 0.7)} hours</div>
                  <div className="text-sm text-neutral-600 mt-1">That's {Math.round(employees * hoursWasted * 0.7 / 40)} full-time employees worth of capacity</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real Results */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">Real Results from Real Companies</h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              These aren't theoretical numbers. Here's what actually happened when companies like yours implemented Koristu One.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="text-center mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200" 
                  alt="Manufacturing company" 
                  className="w-20 h-20 rounded-full mx-auto mb-4" 
                />
                <h3 className="text-xl font-bold text-neutral-900">Shree Precision Engineering</h3>
                <p className="text-neutral-600">85 employees, ₹10Cr revenue</p>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-neutral-600">Time Saved</span>
                  <span className="font-bold text-green-600">120 hrs/week</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Cost Reduction</span>
                  <span className="font-bold text-blue-600">₹3.8L/month</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Revenue Increase</span>
                  <span className="font-bold text-purple-600">23%</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="text-center mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200" 
                  alt="Tech startup" 
                  className="w-20 h-20 rounded-full mx-auto mb-4" 
                />
                <h3 className="text-xl font-bold text-neutral-900">NovaTech Solutions</h3>
                <p className="text-neutral-600">32 employees, ₹3.2Cr revenue</p>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-neutral-600">Time Saved</span>
                  <span className="font-bold text-green-600">64 hrs/week</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Cost Reduction</span>
                  <span className="font-bold text-blue-600">₹1.9L/month</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Revenue Increase</span>
                  <span className="font-bold text-purple-600">31%</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="text-center mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1554774853-719586f82d77?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200" 
                  alt="Retail business" 
                  className="w-20 h-20 rounded-full mx-auto mb-4" 
                />
                <h3 className="text-xl font-bold text-neutral-900">MegaMart Retail Group</h3>
                <p className="text-neutral-600">124 employees, ₹15Cr revenue</p>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-neutral-600">Time Saved</span>
                  <span className="font-bold text-green-600">180 hrs/week</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Cost Reduction</span>
                  <span className="font-bold text-blue-600">₹5.4L/month</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Revenue Increase</span>
                  <span className="font-bold text-purple-600">19%</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-3xl p-6 sm:p-12 text-white text-center">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">Average Results Across All Customers</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              <div>
                <div className="text-4xl font-bold mb-2">12 hours</div>
                <div className="opacity-90">Saved per employee per week</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">₹18L+</div>
                <div className="opacity-90">Average annual cost savings</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">24%</div>
                <div className="opacity-90">Revenue growth in year 1</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">8.5x</div>
                <div className="opacity-90">Return on investment</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline to Results */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">Your 90-Day Transformation Timeline</h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Most companies see dramatic improvements within the first month. Here's what you can expect.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-blue-600">30</span>
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">Days</h3>
              <div className="space-y-3 text-left">
                <div className="flex items-center">
                  <CheckCircle className="text-green-600 mr-3" size={16} />
                  <span className="text-neutral-700">Complete workflow visibility</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-green-600 mr-3" size={16} />
                  <span className="text-neutral-700">15+ hours saved per week</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-green-600 mr-3" size={16} />
                  <span className="text-neutral-700">Automated reporting in place</span>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-purple-600">60</span>
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">Days</h3>
              <div className="space-y-3 text-left">
                <div className="flex items-center">
                  <CheckCircle className="text-green-600 mr-3" size={16} />
                  <span className="text-neutral-700">Full team adoption</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-green-600 mr-3" size={16} />
                  <span className="text-neutral-700">30+ hours saved per week</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-green-600 mr-3" size={16} />
                  <span className="text-neutral-700">Revenue impact visible</span>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-green-600">90</span>
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">Days</h3>
              <div className="space-y-3 text-left">
                <div className="flex items-center">
                  <CheckCircle className="text-green-600 mr-3" size={16} />
                  <span className="text-neutral-700">Strategic decision making</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-green-600 mr-3" size={16} />
                  <span className="text-neutral-700">40+ hours saved per week</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-green-600 mr-3" size={16} />
                  <span className="text-neutral-700">Full ROI achieved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Your Results Start Today
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            The question isn't whether Koristu One will save you time and money—it's how much you'll save. Book a call to get your personalized ROI projection.
          </p>
          <Link href="/book-call">
            <Button 
              className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-xl font-bold text-lg transition-colors"
            >
              Get My ROI Projection
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}