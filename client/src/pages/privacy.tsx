import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Lock, Eye, Database, Phone } from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function Privacy() {

  return (
    <div className="min-h-screen bg-white">
      <Header />
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-800 mb-6">
              Privacy <span className="text-primary">Policy</span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
              Your privacy and data security are our top priorities. Here's how we protect your information and respect your privacy.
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
            <h2 className="text-2xl font-bold text-neutral-800 mb-6 text-center">Privacy at a Glance</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <Shield className="text-primary mx-auto mb-3" size={32} />
                <h3 className="font-semibold text-neutral-800 mb-2">Bank-Level Security</h3>
                <p className="text-sm text-neutral-600">Enterprise encryption protects all your data</p>
              </div>
              <div className="text-center">
                <Lock className="text-primary mx-auto mb-3" size={32} />
                <h3 className="font-semibold text-neutral-800 mb-2">No Data Selling</h3>
                <p className="text-sm text-neutral-600">We never sell or share your information</p>
              </div>
              <div className="text-center">
                <Eye className="text-primary mx-auto mb-3" size={32} />
                <h3 className="font-semibold text-neutral-800 mb-2">Full Transparency</h3>
                <p className="text-sm text-neutral-600">Clear policies, no hidden practices</p>
              </div>
              <div className="text-center">
                <Database className="text-primary mx-auto mb-3" size={32} />
                <h3 className="font-semibold text-neutral-800 mb-2">Your Data Control</h3>
                <p className="text-sm text-neutral-600">Export or delete your data anytime</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 lg:p-12 space-y-8">
            
            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">Information We Collect</h2>
              <div className="space-y-4 text-neutral-700">
                <p><strong>Account Information:</strong> When you create an account, we collect your name, email address, company name, and contact information.</p>
                <p><strong>Business Data:</strong> Information you enter into Koristu One, including customer data, inventory records, financial information, and other business-related content.</p>
                <p><strong>Usage Information:</strong> How you interact with our platform, including features used, login times, and system performance data to improve our service.</p>
                <p><strong>Technical Information:</strong> IP address, browser type, device information, and other technical details necessary for service delivery and security.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">How We Use Your Information</h2>
              <div className="space-y-4 text-neutral-700">
                <p><strong>Service Delivery:</strong> To provide, maintain, and improve Koristu One's functionality and features.</p>
                <p><strong>Customer Support:</strong> To respond to your questions, provide technical assistance, and resolve issues.</p>
                <p><strong>Security:</strong> To protect against fraud, unauthorized access, and other security threats.</p>
                <p><strong>Communications:</strong> To send important service updates, security alerts, and occasional product improvements (you can opt out).</p>
                <p><strong>Analytics:</strong> To understand usage patterns and improve our platform (using aggregated, anonymized data only).</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">Information Sharing</h2>
              <div className="space-y-4 text-neutral-700">
                <p><strong>We Do NOT Sell Your Data:</strong> Koristu One will never sell, rent, or trade your personal or business information to third parties.</p>
                <p><strong>Service Providers:</strong> We may share limited information with trusted service providers (like cloud hosting) who help us operate our platform, under strict confidentiality agreements.</p>
                <p><strong>Legal Requirements:</strong> We may disclose information if required by law, court order, or to protect the rights and safety of our users.</p>
                <p><strong>Business Transfers:</strong> In the unlikely event of a merger or acquisition, user information may be transferred as part of the business assets.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">Data Security</h2>
              <div className="space-y-4 text-neutral-700">
                <p><strong>Encryption:</strong> All data is encrypted in transit and at rest using industry-standard encryption protocols.</p>
                <p><strong>Access Controls:</strong> Strict access controls ensure only authorized personnel can access systems, and only when necessary.</p>
                <p><strong>Regular Audits:</strong> We conduct regular security audits and penetration testing to identify and address potential vulnerabilities.</p>
                <p><strong>Secure Infrastructure:</strong> Our platform is hosted on enterprise-grade cloud infrastructure with advanced security monitoring.</p>
                <p><strong>Employee Training:</strong> All team members receive regular security training and sign confidentiality agreements.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">Your Rights and Choices</h2>
              <div className="space-y-4 text-neutral-700">
                <p><strong>Access:</strong> You can access and review all your personal and business data within your Koristu One account.</p>
                <p><strong>Correction:</strong> You can update or correct your information at any time through your account settings.</p>
                <p><strong>Export:</strong> You can export your data in standard formats at any time through our export tools.</p>
                <p><strong>Deletion:</strong> You can request deletion of your account and all associated data (subject to legal retention requirements).</p>
                <p><strong>Communication Preferences:</strong> You can opt out of marketing communications while still receiving important service updates.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">Data Retention</h2>
              <div className="space-y-4 text-neutral-700">
                <p><strong>Active Accounts:</strong> We retain your information as long as your account is active and you're using our services.</p>
                <p><strong>Inactive Accounts:</strong> If you cancel your subscription, we retain your data for 90 days to allow for reactivation, then securely delete it.</p>
                <p><strong>Legal Requirements:</strong> Some information may be retained longer if required by applicable laws or regulations.</p>
                <p><strong>Backups:</strong> Data in backup systems is automatically deleted according to our backup retention schedule (maximum 1 year).</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">International Transfers</h2>
              <div className="space-y-4 text-neutral-700">
                <p>Koristu One is based in the United States. If you're accessing our service from outside the US, your information may be transferred to and processed in the US.</p>
                <p>We implement appropriate safeguards to protect your information when it's transferred internationally, including:</p>
                <ul className="list-disc list-inside ml-4 space-y-2">
                  <li>Standard contractual clauses approved by relevant authorities</li>
                  <li>Ensuring adequate protection levels in destination countries</li>
                  <li>Implementing additional security measures as needed</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">Children's Privacy</h2>
              <div className="space-y-4 text-neutral-700">
                <p>Koristu One is designed for business use and is not intended for children under 16. We do not knowingly collect personal information from children under 16. If we become aware that we have collected such information, we will take steps to delete it promptly.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">Changes to This Policy</h2>
              <div className="space-y-4 text-neutral-700">
                <p>We may update this privacy policy from time to time to reflect changes in our practices or legal requirements. When we make significant changes, we will:</p>
                <ul className="list-disc list-inside ml-4 space-y-2">
                  <li>Notify you via email at least 30 days before changes take effect</li>
                  <li>Update the "Last updated" date at the top of this policy</li>
                  <li>Provide a summary of key changes in our notification</li>
                </ul>
                <p>Your continued use of Koristu One after changes take effect constitutes acceptance of the updated policy.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-4">Contact Us</h2>
              <div className="space-y-4 text-neutral-700">
                <p>If you have questions about this privacy policy or how we handle your information, please contact us:</p>
                <div className="bg-neutral-50 rounded-lg p-4 space-y-2">
                  <p><strong>Email:</strong> privacy@koristu.com</p>
                  <p><strong>Phone:</strong> +1 (555) 123-KORI</p>
                  <p><strong>Mail:</strong> Kaiten Software Privacy Team, San Francisco, CA</p>
                </div>
                <p>We're committed to addressing your privacy concerns and will respond to all inquiries within 48 hours.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-primary/5 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-neutral-800 mb-4">Questions About Privacy?</h2>
            <p className="text-xl text-neutral-600 mb-6">
              We're here to address any concerns about how we protect your data.
            </p>
            <Link href="/contact">
              <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center mx-auto">
                Contact Our Privacy Team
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