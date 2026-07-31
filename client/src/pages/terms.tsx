import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, Scale, Shield, Users } from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function Terms() {

  return (
    <div className="min-h-screen bg-white">
      <Header />
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-800 mb-6">
              Terms of <span className="text-primary">Service</span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              Our terms are designed to be fair, transparent, and protect both your business and ours. Here's what you need to know about using Koristu One.
            </p>
            <p className="text-neutral-600">
              Last updated: January 2025
            </p>
          </div>
        </div>
      </section>

      {/* Quick Overview */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary/5 rounded-2xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-neutral-800 mb-6 text-center">Terms Overview</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <FileText className="text-primary mx-auto mb-3" size={32} />
                <h3 className="font-semibold text-neutral-800 mb-2">Clear Terms</h3>
                <p className="text-sm text-neutral-600">No confusing legal jargon or hidden clauses</p>
              </div>
              <div className="text-center">
                <Scale className="text-primary mx-auto mb-3" size={32} />
                <h3 className="font-semibold text-neutral-800 mb-2">Fair Usage</h3>
                <p className="text-sm text-neutral-600">Reasonable limits designed for business growth</p>
              </div>
              <div className="text-center">
                <Users className="text-primary mx-auto mb-3" size={32} />
                <h3 className="font-semibold text-neutral-800 mb-2">User Rights</h3>
                <p className="text-sm text-neutral-600">Your rights and responsibilities clearly defined</p>
              </div>
              <div className="text-center">
                <Shield className="text-primary mx-auto mb-3" size={32} />
                <h3 className="font-semibold text-neutral-800 mb-2">Data Protection</h3>
                <p className="text-sm text-neutral-600">Your business data remains yours</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 lg:p-12 space-y-8">
            
            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">1. Acceptance of Terms</h2>
              <div className="space-y-4 text-neutral-700">
                <p>By accessing and using Koristu One, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our service.</p>
                <p>These terms apply to all users of Koristu One, including administrators, team members, and any other individuals who access the platform through your account.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">2. Service Description</h2>
              <div className="space-y-4 text-neutral-700">
                <p>Koristu One is a comprehensive business management platform that provides:</p>
                <ul className="list-disc list-inside ml-4 space-y-2">
                  <li>Customer relationship management (CRM)</li>
                  <li>Inventory and supply chain management</li>
                  <li>Financial management and accounting</li>
                  <li>Project management and collaboration tools</li>
                  <li>Business analytics and reporting</li>
                  <li>Workflow automation capabilities</li>
                </ul>
                <p>We reserve the right to modify, suspend, or discontinue any aspect of the service with reasonable notice to users.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">3. Account Registration and Security</h2>
              <div className="space-y-4 text-neutral-700">
                <p><strong>Account Creation:</strong> You must provide accurate and complete information when creating your account. You are responsible for maintaining the accuracy of your account information.</p>
                <p><strong>Account Security:</strong> You are responsible for maintaining the security of your account credentials. You must notify us immediately of any unauthorized access or security breaches.</p>
                <p><strong>Account Responsibility:</strong> You are responsible for all activities that occur under your account, including actions by team members you've granted access.</p>
                <p><strong>One Account Per Business:</strong> Each business entity may maintain only one active Koristu One account unless specifically authorized by us.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">4. Subscription and Payment Terms</h2>
              <div className="space-y-4 text-neutral-700">
                <p><strong>Subscription Plans:</strong> Koristu One is offered through various subscription plans with different features and usage limits. Current pricing is available on our website.</p>
                <p><strong>Payment:</strong> Subscription fees are billed monthly or annually in advance. All fees are non-refundable except as specifically stated in these terms.</p>
                <p><strong>Auto-Renewal:</strong> Subscriptions automatically renew unless cancelled at least 24 hours before the renewal date.</p>
                <p><strong>Price Changes:</strong> We may change subscription prices with 30 days advance notice. Existing subscribers will be grandfathered at current rates for one billing cycle.</p>
                <p><strong>Failed Payments:</strong> If payment fails, we'll attempt to collect payment for up to 10 days. After that, your account may be suspended until payment is received.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">5. Acceptable Use Policy</h2>
              <div className="space-y-4 text-neutral-700">
                <p>You agree to use Koristu One only for lawful business purposes. You will not:</p>
                <ul className="list-disc list-inside ml-4 space-y-2">
                  <li>Use the service for any illegal activities or to violate any laws</li>
                  <li>Attempt to gain unauthorized access to our systems or other users' accounts</li>
                  <li>Upload malicious code, viruses, or harmful content</li>
                  <li>Use the service to spam, harass, or send unsolicited communications</li>
                  <li>Reverse engineer, decompile, or attempt to extract source code</li>
                  <li>Resell or redistribute access to Koristu One without authorization</li>
                  <li>Use automated systems to access the service beyond normal usage patterns</li>
                </ul>
                <p>Violation of this policy may result in immediate account suspension or termination.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">6. Data Ownership and Privacy</h2>
              <div className="space-y-4 text-neutral-700">
                <p><strong>Your Data:</strong> You retain full ownership of all data you upload, create, or store in Koristu One. We do not claim any ownership rights to your business data.</p>
                <p><strong>Data Usage:</strong> We may access your data only to provide the service, provide support, or comply with legal requirements. We will never use your data for competitive purposes.</p>
                <p><strong>Data Export:</strong> You can export your data at any time in standard formats. Upon account termination, you have 90 days to export your data before it's permanently deleted.</p>
                <p><strong>Privacy:</strong> Our handling of your personal and business information is governed by our Privacy Policy, which is incorporated into these terms by reference.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">7. Service Availability and Support</h2>
              <div className="space-y-4 text-neutral-700">
                <p><strong>Uptime:</strong> We strive to maintain 99.9% uptime but cannot guarantee uninterrupted service. We will provide advance notice of planned maintenance when possible.</p>
                <p><strong>Support:</strong> Paid subscribers receive priority support via email and phone during business hours, with 24/7 support for critical issues.</p>
                <p><strong>Service Updates:</strong> We regularly update Koristu One with new features and improvements. Most updates are deployed automatically without service interruption.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">8. Intellectual Property</h2>
              <div className="space-y-4 text-neutral-700">
                <p><strong>Koristu One Platform:</strong> The Koristu One software, including all code, designs, trademarks, and intellectual property, is owned by Kaiten Software and protected by intellectual property laws.</p>
                <p><strong>License to Use:</strong> We grant you a limited, non-exclusive license to use Koristu One during your subscription period, subject to these terms.</p>
                <p><strong>Feedback:</strong> Any feedback, suggestions, or ideas you provide about Koristu One may be used by us without compensation or attribution.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">9. Termination</h2>
              <div className="space-y-4 text-neutral-700">
                <p><strong>Termination by You:</strong> You may cancel your subscription at any time through your account settings or by contacting support. Cancellation takes effect at the end of your current billing period.</p>
                <p><strong>Termination by Us:</strong> We may terminate your account for violation of these terms, non-payment, or if we discontinue the service (with 90 days notice).</p>
                <p><strong>Effect of Termination:</strong> Upon termination, your access to Koristu One will cease, and your data will be retained for 90 days for potential reactivation, then permanently deleted.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">10. Disclaimers and Limitation of Liability</h2>
              <div className="space-y-4 text-neutral-700">
                <p><strong>Service Disclaimer:</strong> Koristu One is provided "as is" without warranties of any kind. We do not guarantee that the service will meet all your business needs or be error-free.</p>
                <p><strong>Limitation of Liability:</strong> Our liability for any claims related to Koristu One is limited to the amount you paid for the service in the 12 months preceding the claim.</p>
                <p><strong>Business Decisions:</strong> Koristu One provides tools and information to help you run your business, but all business decisions remain your responsibility.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">11. Indemnification</h2>
              <div className="space-y-4 text-neutral-700">
                <p>You agree to indemnify and hold Kaiten Software harmless from any claims, damages, or losses arising from:</p>
                <ul className="list-disc list-inside ml-4 space-y-2">
                  <li>Your use of Koristu One in violation of these terms</li>
                  <li>Your business operations and decisions</li>
                  <li>Data you upload or store in Koristu One</li>
                  <li>Your violation of any laws or third-party rights</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">12. Governing Law and Disputes</h2>
              <div className="space-y-4 text-neutral-700">
                <p><strong>Governing Law:</strong> These terms are governed by the laws of California, United States, without regard to conflict of law principles.</p>
                <p><strong>Dispute Resolution:</strong> Any disputes will first be addressed through good faith negotiations. If unresolved, disputes will be settled through binding arbitration in San Francisco, California.</p>
                <p><strong>Class Action Waiver:</strong> You agree to resolve disputes individually and waive any right to participate in class action lawsuits.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">13. Changes to Terms</h2>
              <div className="space-y-4 text-neutral-700">
                <p>We may update these terms from time to time. Significant changes will be communicated via email at least 30 days before taking effect. Continued use of Koristu One after changes constitutes acceptance of the updated terms.</p>
                <p>You can always find the current version of these terms on our website.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">14. Contact Information</h2>
              <div className="space-y-4 text-neutral-700">
                <p>For questions about these terms or our service, contact us:</p>
                <div className="bg-neutral-50 rounded-lg p-4 space-y-2">
                  <p><strong>Email:</strong> legal@koristu.com</p>
                  <p><strong>Phone:</strong> +1 (555) 123-KORI</p>
                  <p><strong>Mail:</strong> Kaiten Software Legal Team, San Francisco, CA</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-primary/5 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-neutral-800 mb-4">Questions About Our Terms?</h2>
            <p className="text-xl text-neutral-600 mb-6">
              We're here to clarify anything about our terms of service.
            </p>
            <Link href="/contact">
              <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center mx-auto">
                Contact Our Legal Team
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}