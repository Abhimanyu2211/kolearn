import Header from "@/components/header";
import Footer from "@/components/footer";
import ExploreIndustries from "@/components/explore-industries";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  GraduationCap, 
  Users, 
  BookOpen, 
  Calendar, 
  CheckCircle, 
  Target, 
  TrendingUp,
  ArrowRight,
  Phone,
  School,
  Clock,
  DollarSign,
  Award,
  FileText,
  UserCheck
} from "lucide-react";

export default function Education() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              Education Management
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {" "}System
              </span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              Streamline educational operations with comprehensive student management, 
              academic tracking, and administrative automation. Perfect for schools, 
              colleges, and educational institutions across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/book-call">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
                >
                  Schedule Education Demo
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Education Challenges */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Education Challenges That Impact Learning
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Educational institutions face unique operational challenges that affect both administrative efficiency and student outcomes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: FileText,
                title: "Paper-Based Administration",
                description: "Manual record keeping, lost documents, and inefficient administrative processes",
                solution: "Digital document management with automated workflows and secure storage"
              },
              {
                icon: Users,
                title: "Student Management Complexity",
                description: "Difficulty tracking student progress, attendance, and performance across multiple subjects",
                solution: "Comprehensive student information system with real-time tracking and analytics"
              },
              {
                icon: DollarSign,
                title: "Fee Management Issues",
                description: "Manual fee collection, payment tracking, and financial reporting challenges",
                solution: "Automated fee management with online payments and financial reporting"
              },
              {
                icon: Calendar,
                title: "Scheduling Conflicts",
                description: "Complex timetabling, resource allocation, and examination scheduling",
                solution: "Intelligent scheduling system with conflict resolution and resource optimization"
              },
              {
                icon: BookOpen,
                title: "Academic Performance Tracking",
                description: "Difficulty monitoring student progress and identifying learning gaps",
                solution: "Advanced analytics for academic performance monitoring and intervention"
              },
              {
                icon: School,
                title: "Communication Gaps",
                description: "Poor communication between teachers, students, and parents",
                solution: "Integrated communication platform with notifications and messaging"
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

      {/* Core Education Features */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Complete Education Management Platform
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Everything you need to run a modern educational institution efficiently
            </p>
          </div>

          <div className="grid gap-12">
            {[
              {
                title: "Student Information System",
                description: "Comprehensive student management with academic records, attendance, and performance tracking",
                features: [
                  "Complete student profiles with photos and documents",
                  "Academic record management with grades and transcripts",
                  "Attendance tracking with biometric integration",
                  "Parent portal for real-time updates",
                  "Fee management with payment tracking",
                  "Disciplinary record management",
                  "Health record tracking",
                  "Alumni management system"
                ],
                benefits: [
                  "Reduce administrative work by 70%",
                  "Improve parent engagement by 85%",
                  "Better student outcome tracking",
                  "Streamlined admission processes"
                ]
              },
              {
                title: "Academic Management",
                description: "Complete academic operations management including curriculum, assessments, and reporting",
                features: [
                  "Curriculum planning and management",
                  "Assignment and homework tracking",
                  "Online examination system",
                  "Grade book with automatic calculations",
                  "Report card generation",
                  "Academic calendar management",
                  "Subject and teacher allocation",
                  "Performance analytics and insights"
                ],
                benefits: [
                  "Improve academic performance by 40%",
                  "Reduce grading time by 60%",
                  "Better curriculum delivery",
                  "Enhanced learning outcomes"
                ]
              },
              {
                title: "Faculty Management",
                description: "Teacher and staff management with scheduling, payroll, and performance tracking",
                features: [
                  "Teacher profiles with qualifications",
                  "Class scheduling and timetable management",
                  "Lesson planning tools",
                  "Payroll and salary management",
                  "Performance evaluation system",
                  "Professional development tracking",
                  "Leave management system",
                  "Substitute teacher management"
                ],
                benefits: [
                  "Optimize teacher schedules by 50%",
                  "Improve faculty satisfaction",
                  "Better professional development",
                  "Efficient resource utilization"
                ]
              },
              {
                title: "Financial Management",
                description: "Complete financial operations including fee collection, budgeting, and financial reporting",
                features: [
                  "Fee structure management",
                  "Online fee payment gateway",
                  "Scholarship and discount management",
                  "Budget planning and tracking",
                  "Expense management",
                  "Financial reporting and analytics",
                  "Tax compliance and filing",
                  "Audit trail maintenance"
                ],
                benefits: [
                  "Increase fee collection by 95%",
                  "Reduce financial errors by 80%",
                  "Better budget control",
                  "Improved financial transparency"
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

      {/* Education Institution Types */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Educational Institutions We Serve
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Specialized solutions for different educational sectors
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "K-12 Schools",
                description: "Primary and secondary education management",
                features: ["Grade management", "Parent communication", "Activity tracking"]
              },
              {
                title: "Colleges & Universities",
                description: "Higher education with complex academic structures",
                features: ["Course management", "Research tracking", "Campus operations"]
              },
              {
                title: "Coaching Centers",
                description: "Test preparation and skill development institutes",
                features: ["Batch management", "Mock tests", "Performance analytics"]
              },
              {
                title: "Vocational Training",
                description: "Technical and professional skill development",
                features: ["Certification tracking", "Industry partnerships", "Placement management"]
              },
              {
                title: "International Schools",
                description: "Multi-curriculum and international standards",
                features: ["Multi-curriculum support", "International reporting", "Global compliance"]
              },
              {
                title: "Special Education",
                description: "Specialized learning needs and support",
                features: ["Individual education plans", "Therapy tracking", "Special assessments"]
              },
              {
                title: "Online Learning",
                description: "Digital education and e-learning platforms",
                features: ["LMS integration", "Online assessments", "Digital content management"]
              },
              {
                title: "Boarding Schools",
                description: "Residential education with hostel management",
                features: ["Hostel management", "Meal planning", "Security monitoring"]
              }
            ].map((type, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <GraduationCap className="text-blue-600" size={24} />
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

      {/* Education ROI */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-neutral-900 mb-6">
            Education Transformation Results
          </h2>
          <p className="text-xl text-neutral-600 mb-12">
            Real improvements achieved by educational institutions using Koristu One
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-green-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-green-600 mb-2">92%</div>
              <div className="text-neutral-600">Parent Satisfaction</div>
              <div className="text-sm text-neutral-500 mt-2">Improvement in communication</div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-blue-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-blue-600 mb-2">75%</div>
              <div className="text-neutral-600">Time Savings</div>
              <div className="text-sm text-neutral-500 mt-2">In administrative tasks</div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserCheck className="text-purple-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-purple-600 mb-2">40%</div>
              <div className="text-neutral-600">Better Learning Outcomes</div>
              <div className="text-sm text-neutral-500 mt-2">Improved student performance</div>
            </div>
          </div>

          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-3" size={24} />
              Schedule Education Consultation
            </Button>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Educational Institution?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join educational institutions across India who have modernized their operations with Koristu One.
          </p>
          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Phone className="mr-3" size={24} />
              Schedule Education Consultation
            </Button>
          </Link>
        </div>
      </section>

      <ExploreIndustries currentIndustry="/industries/education" />

      <Footer />
    </div>
  );
}