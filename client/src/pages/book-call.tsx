import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, CheckCircle, Star, Phone, TrendingUp, Target, BarChart3, Award, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

export default function BookCall() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    revenue: "",
    timeZone: "",
    challenges: "",
    preferredTime: ""
  });
  
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/book-call', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        toast({
          title: "Call Booked Successfully!",
          description: "We'll contact you within 24 hours to confirm your discovery call.",
        });
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          company: "",
          revenue: "",
          timeZone: "",
          challenges: "",
          preferredTime: ""
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to book call. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-primary/10">
      {/* Header with Logo */}
      <header className="bg-white shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center">
              <img src="/logo.png" alt="Koristu Logo" className="h-10 w-10 mr-3" />
              <span className="text-2xl font-bold text-neutral-800">Koristu One</span>
            </Link>
            <div className="text-sm text-neutral-600">
              Schedule Business Consultation
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-16 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <span className="bg-red-50 text-red-600 px-6 py-3 rounded-full text-lg font-bold inline-flex items-center">
              🔥 LIMITED SPOTS AVAILABLE - Book Now!
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-neutral-800 leading-tight mb-8 font-poppins">
            Get Your <span className="text-primary">FREE</span> Business 
            <span className="text-success block">Transformation</span> Call
          </h1>
          
          <p className="text-2xl text-neutral-600 mb-8 leading-relaxed max-w-3xl mx-auto font-helvetica">
            Get the <strong>same enterprise-level systems that Fortune 500 companies use</strong> - 
            but designed for growing businesses like yours. <strong>Finally affordable, incredibly powerful.</strong>
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <CheckCircle className="text-success mx-auto mb-4" size={40} />
              <h3 className="font-bold text-lg mb-2">Enterprise Power, Small Business Price</h3>
              <p className="text-neutral-600">Get Fortune 500 systems without Fortune 500 costs</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <Clock className="text-primary mx-auto mb-4" size={40} />
              <h3 className="font-bold text-lg mb-2">45 Minutes</h3>
              <p className="text-neutral-600">Focused strategy session tailored to you</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <Star className="text-yellow-500 mx-auto mb-4" size={40} />
              <h3 className="font-bold text-lg mb-2">Guaranteed Results</h3>
              <p className="text-neutral-600">Walk away with actionable insights</p>
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Get Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-neutral-800 text-center mb-12">
            What You'll Get On This <span className="text-primary">FREE</span> Call
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">1</div>
                <div>
                  <h3 className="font-bold text-xl mb-2">Business Chaos Audit</h3>
                  <p className="text-neutral-600">We'll identify exactly where you're losing time, money, and sanity in your current operations.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">2</div>
                <div>
                  <h3 className="font-bold text-xl mb-2">Custom Growth Strategy</h3>
                  <p className="text-neutral-600">Get a personalized roadmap to scale your business without working more hours.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">3</div>
                <div>
                  <h3 className="font-bold text-xl mb-2">Profit Optimization Plan</h3>
                  <p className="text-neutral-600">Discover hidden revenue opportunities you're missing right now.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">4</div>
                <div>
                  <h3 className="font-bold text-xl mb-2">Implementation Timeline</h3>
                  <p className="text-neutral-600">Walk away with a clear 30-day action plan to transform your business.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-neutral-800 mb-6">
                ⚠️ WARNING: This Call Is NOT For Everyone
              </h3>
              
              <p className="text-neutral-700 mb-6 font-medium">
                This strategy session is ONLY for business owners who:
              </p>
              
              <ul className="space-y-3 text-neutral-700">
                <li className="flex items-center">
                  <CheckCircle className="text-success mr-3" size={20} />
                  Are serious about scaling their business
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-success mr-3" size={20} />
                  Currently doing $100K+ in annual revenue
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-success mr-3" size={20} />
                  Ready to invest in proven systems
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-success mr-3" size={20} />
                  Want to work ON their business, not IN it
                </li>
              </ul>
              
              <div className="mt-8 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
                <p className="text-sm font-medium text-yellow-800">
                  <strong>Note:</strong> We only accept 20 new clients per month. If you're not ready to take action, please don't take a spot from someone who is.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-neutral-800 mb-4">
                Schedule Your <span className="text-primary">Business</span> Consultation
              </h2>
              <p className="text-lg text-neutral-600">
                Fill out the form below and we'll contact you within 24 hours to discuss our services and pricing.
              </p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => handleChange('firstName', e.target.value)}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => handleChange('lastName', e.target.value)}
                    required
                    className="mt-1"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    required
                    className="mt-1"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="company">Company Name *</Label>
                <Input
                  id="company"
                  type="text"
                  value={formData.company}
                  onChange={(e) => handleChange('company', e.target.value)}
                  required
                  className="mt-1"
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="revenue">Annual Revenue *</Label>
                  <Select onValueChange={(value) => handleChange('revenue', value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select revenue range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="less-than-100k">Less than $100K (₹85 Lakh)</SelectItem>
                      <SelectItem value="100k-500k">$100K - $500K (₹85 Lakh - ₹4.25 Crore)</SelectItem>
                      <SelectItem value="500k-1m">$500K - $1M (₹4.25 Crore - ₹8.5 Crore)</SelectItem>
                      <SelectItem value="1m-5m">$1M - $5M (₹8.5 Crore - ₹42.5 Crore)</SelectItem>
                      <SelectItem value="5m-10m">$5M - $10M (₹42.5 Crore - ₹85 Crore)</SelectItem>
                      <SelectItem value="10m+">$10M+ (₹85 Crore+)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="timeZone">Time Zone *</Label>
                  <Select onValueChange={(value) => handleChange('timeZone', value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select your time zone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ist">India Standard Time (IST) UTC+5:30</SelectItem>
                      <SelectItem value="gmt">Greenwich Mean Time (GMT) UTC+0</SelectItem>
                      <SelectItem value="est">Eastern Standard Time (EST) UTC-5</SelectItem>
                      <SelectItem value="cst">Central Standard Time (CST) UTC-6</SelectItem>
                      <SelectItem value="mst">Mountain Standard Time (MST) UTC-7</SelectItem>
                      <SelectItem value="pst">Pacific Standard Time (PST) UTC-8</SelectItem>
                      <SelectItem value="cet">Central European Time (CET) UTC+1</SelectItem>
                      <SelectItem value="jst">Japan Standard Time (JST) UTC+9</SelectItem>
                      <SelectItem value="aest">Australian Eastern Time (AEST) UTC+10</SelectItem>
                      <SelectItem value="cst-china">China Standard Time (CST) UTC+8</SelectItem>
                      <SelectItem value="sgt">Singapore Time (SGT) UTC+8</SelectItem>
                      <SelectItem value="gst">Gulf Standard Time (GST) UTC+4</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label htmlFor="preferredTime">Preferred Call Time</Label>
                <Select onValueChange={(value) => handleChange('preferredTime', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="When works best for you?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="morning">Morning (9 AM - 12 PM)</SelectItem>
                    <SelectItem value="afternoon">Afternoon (12 PM - 5 PM)</SelectItem>
                    <SelectItem value="evening">Evening (5 PM - 8 PM)</SelectItem>
                    <SelectItem value="flexible">I'm flexible</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="challenges">What's your biggest business challenge right now? *</Label>
                <Textarea
                  id="challenges"
                  value={formData.challenges}
                  onChange={(e) => handleChange('challenges', e.target.value)}
                  placeholder="Tell us about the main pain points keeping you up at night..."
                  required
                  className="mt-1 min-h-[120px]"
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary-dark text-white text-xl py-6 rounded-lg font-bold transition-all transform hover:scale-105"
              >
                <Phone className="mr-3" size={24} />
                SCHEDULE CONSULTATION NOW
              </Button>
              
              <p className="text-sm text-neutral-500 text-center">
                By submitting this form, you agree to be contacted by our team. No spam, guaranteed.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-neutral-800 mb-6">
                Meet Ravindra Soni, Your Business Transformation Expert
              </h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <Award className="text-primary mr-3 mt-1" size={20} />
                  <div>
                    <p className="font-semibold text-neutral-800">Fortune 500 & Fortune 100 Experience</p>
                    <p className="text-neutral-600 text-sm">Streamlined operations for multinational corporations through innovative software solutions, delivering millions in cost savings and efficiency gains.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Users className="text-primary mr-3 mt-1" size={20} />
                  <div>
                    <p className="font-semibold text-neutral-800">Global Leadership Across All Business Sizes</p>
                    <p className="text-neutral-600 text-sm">25+ years working internationally with companies from startups to enterprise giants, collaborating with everyone from operators to CEOs and CXOs.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <TrendingUp className="text-primary mr-3 mt-1" size={20} />
                  <div>
                    <p className="font-semibold text-neutral-800">Proven Software Solutions Expert</p>
                    <p className="text-neutral-600 text-sm">Successfully transformed business operations for 500+ companies worldwide through strategic software implementation and process optimization.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Target className="text-primary mr-3 mt-1" size={20} />
                  <div>
                    <p className="font-semibold text-neutral-800">C-Suite to Frontline Experience</p>
                    <p className="text-neutral-600 text-sm">Unique perspective from working at every organizational level - understands both strategic vision and operational realities that drive real results.</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded">
                <p className="text-neutral-700 italic">
                  "From Fortune 100 boardrooms to small business back offices, I've seen every type of operational challenge imaginable. 
                  Whether you're a startup founder or managing a multi-million dollar enterprise, the principles of efficient systems remain the same. 
                  My international experience across all business sizes gives me unique insights into what actually works. In 30 minutes, 
                  I can show you exactly how to implement the same streamlined processes I've used with global corporations."
                </p>
                <p className="text-neutral-800 font-semibold mt-3">- Ravindra Soni, Founder & CEO</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-8">
                <div className="w-48 h-48 mx-auto mb-6">
                  <img 
                    src="/ravindra-soni.jpg" 
                    alt="Ravindra Soni - Business Transformation Expert" 
                    className="w-full h-full rounded-full object-cover shadow-lg"
                  />
                </div>
                
                <h3 className="text-xl font-bold text-neutral-800 mb-2">Ravindra Soni</h3>
                <p className="text-neutral-600 mb-2">Founder & CEO, Koristu One by Kaiten Software India</p>
                <p className="text-sm text-neutral-500 mb-4">Business Analysis & Product Management Consultant</p>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-white rounded-lg p-3 shadow-sm">
                    <div className="font-bold text-2xl text-primary">Fortune 500</div>
                    <div className="text-neutral-600">Companies Served</div>
                  </div>
                  <div className="bg-white rounded-lg p-3 shadow-sm">
                    <div className="font-bold text-2xl text-success">25+</div>
                    <div className="text-neutral-600">Years Global Experience</div>
                  </div>
                  <div className="bg-white rounded-lg p-3 shadow-sm">
                    <div className="font-bold text-2xl text-primary">500+</div>
                    <div className="text-neutral-600">Businesses Transformed</div>
                  </div>
                  <div className="bg-white rounded-lg p-3 shadow-sm">
                    <div className="font-bold text-2xl text-success">$Millions</div>
                    <div className="text-neutral-600">In Cost Savings</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-neutral-800 mb-12">
            Join 500+ Indian Business Owners Who've Already Transformed Their Operations
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-neutral-600 italic mb-4">
                "Having worked with Fortune 500 consultants before, I was skeptical. But Ravindra's approach is different - he understands both enterprise-level strategy and Indian SME realities. Saved me 20 hours per week immediately."
              </p>
              <div className="font-semibold">Arjun Sharma, CEO, Mumbai</div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-neutral-600 italic mb-4">
                "Ravindra's international experience really shows. He brought Fortune 500-level processes to our mid-size company without the complexity. Perfect for Indian businesses looking to scale."
              </p>
              <div className="font-semibold">Priya Patel, Founder, Bangalore</div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-neutral-600 italic mb-4">
                "Best business decision I've made in years. Ravindra understands the unique challenges of running a business in India. Worth every minute of the call."
              </p>
              <div className="font-semibold">Vikram Singh, Owner, Delhi</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-800 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <img src="/logo.png" alt="Koristu Logo" className="h-8 w-8 mr-3" />
            <span className="text-xl font-bold">Koristu One</span>
          </div>
          <p className="text-neutral-400 text-sm">
            Transform your business operations with proven systems and strategies.
          </p>
          <p className="text-neutral-500 text-xs mt-4">
            © 2024 Koristu One by Kaiten Software. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}