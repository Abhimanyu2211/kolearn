import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, MessageCircle } from "lucide-react";

const faqData = [
  {
    question: "How quickly can we get started with Koristu One?",
    answer: "Most businesses can be up and running within 24-48 hours. Our onboarding team will help you import your existing data and configure the system to match your business processes. The 30-day free trial gives you plenty of time to get comfortable with all features."
  },
  {
    question: "Can Koristu One integrate with our existing software?",
    answer: "Yes! Koristu One offers over 200+ pre-built integrations with popular business software including QuickBooks, Shopify, Salesforce, and many more. We also provide REST APIs for custom integrations, and our team can help with more complex integration needs."
  },
  {
    question: "Is my data secure with Koristu One?",
    answer: "Absolutely. We use bank-level security with 256-bit SSL encryption, regular security audits, and SOC 2 Type II compliance. Your data is backed up continuously and stored in secure, geographically distributed data centers. We also offer role-based access controls and activity logging."
  },
  {
    question: "What kind of support do you provide?",
    answer: "All plans include comprehensive support through our help center, video tutorials, and email support. Professional and Enterprise plans include priority support with phone access. Enterprise customers get dedicated account managers and can schedule regular check-ins with our success team."
  },
  {
    question: "Can I customize Koristu One for my specific industry?",
    answer: "Yes! Koristu One is highly configurable and we offer industry-specific templates for manufacturing, retail, wholesale, services, and more. You can customize fields, workflows, reports, and even create custom modules. Our Professional Services team can help with more extensive customizations."
  }
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-neutral-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-800 mb-6 font-poppins">
            Frequently Asked 
            <span className="text-primary"> Questions</span>
          </h2>
          <p className="text-xl text-neutral-600 font-helvetica">
            Got questions? We've got answers. Here are the most common questions about Koristu One.
          </p>
        </div>
        
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div key={index} className="bg-white rounded-lg border border-neutral-200">
              <button 
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-neutral-50 transition-colors"
                onClick={() => toggleItem(index)}
              >
                <span className="font-semibold text-neutral-800">{item.question}</span>
                {openItems.includes(index) ? 
                  <ChevronUp className="text-neutral-600" size={20} /> :
                  <ChevronDown className="text-neutral-600" size={20} />
                }
              </button>
              {openItems.includes(index) && (
                <div className="px-6 pb-4">
                  <p className="text-neutral-600">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-neutral-600 mb-4">Still have questions?</p>
          <Button 
            onClick={scrollToContact}
            className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            <MessageCircle className="mr-2" size={16} />
            Contact Support
          </Button>
        </div>
      </div>
    </section>
  );
}
