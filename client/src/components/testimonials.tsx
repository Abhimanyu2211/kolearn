import { Button } from "@/components/ui/button";
import { Download, Star } from "lucide-react";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-800 mb-6 font-poppins">
            Real Business Owners <br></br>Who Got Their
            <span className="text-success"> Lives Back</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto font-helvetica">
            These entrepreneurs were drowning in chaos just like you. Now they
            run profitable, stress-free businesses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-neutral-50 rounded-2xl p-8">
            <div className="flex items-center mb-4">
              <div className="text-yellow-400 text-xl flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" />
                ))}
              </div>
            </div>
            <p className="text-neutral-600 mb-6 italic">
              "Koristu One cut our production scheduling time from 6 hours to 30
              minutes and gave management a 360° view of our margins. I now
              spend weekends with my family instead of fixing business
              problems."
            </p>
            <div className="flex items-center">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=80&h=80"
                alt="Professional business woman CEO"
                className="w-12 h-12 rounded-full mr-4 object-cover"
              />
              <div>
                <div className="font-semibold text-neutral-800">
                  Arun Sharma
                </div>
                <div className="text-sm text-neutral-600">
                  COO, PrecisionFab
                </div>
              </div>
            </div>
          </div>

          <div className="bg-neutral-50 rounded-2xl p-8">
            <div className="flex items-center mb-4">
              <div className="text-yellow-400 text-xl flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" />
                ))}
              </div>
            </div>
            <p className="text-neutral-600 mb-6 italic">
              "Before Koristu One, I was drowning in spreadsheets and staying up
              until 2 AM doing financial reports. Now everything is automated
              and I actually know my real profit every day. I sleep better
              knowing my finances are under control."
            </p>
            <div className="flex items-center">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=80&h=80"
                alt="Professional business man CFO"
                className="w-12 h-12 rounded-full mr-4 object-cover"
              />
              <div>
                <div className="font-semibold text-neutral-800">
                  Michael Rodriguez
                </div>
                <div className="text-sm text-neutral-600">CFO, GrowthCorp</div>
              </div>
            </div>
          </div>

          <div className="bg-neutral-50 rounded-2xl p-8">
            <div className="flex items-center mb-4">
              <div className="text-yellow-400 text-xl flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" />
                ))}
              </div>
            </div>
            <p className="text-neutral-600 mb-6 italic">
              "I used to panic every time a customer called because I never knew
              if we had their product in stock or when it would ship. Koristu
              One ended that nightmare. Now I have complete confidence in every
              customer interaction and our sales have doubled."
            </p>
            <div className="flex items-center">
              <img
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=80&h=80"
                alt="Professional business operations manager"
                className="w-12 h-12 rounded-full mr-4 object-cover"
              />
              <div>
                <div className="font-semibold text-neutral-800">
                  Lisa Thompson
                </div>
                <div className="text-sm text-neutral-600">
                  Operations Manager, FlexiManufacturing
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Case Study Section */}
        <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl p-8 md:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-neutral-800 mb-6">
                Case Study: 300% Growth in 12 Months
              </h3>
              <p className="text-lg text-neutral-600 mb-6">
                See how MidSize Manufacturing scaled from $2M to $8M in annual
                revenue using Koristu One's integrated business management
                platform.
              </p>

              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">300%</div>
                  <div className="text-sm text-neutral-600">Revenue Growth</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">50%</div>
                  <div className="text-sm text-neutral-600">Cost Reduction</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">90%</div>
                  <div className="text-sm text-neutral-600">Time Savings</div>
                </div>
              </div>

              <Button className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                <Download className="mr-2" size={16} />
                Download Full Case Study
              </Button>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                alt="Modern business dashboard with growth metrics and analytics"
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
