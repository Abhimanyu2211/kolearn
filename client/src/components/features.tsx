import { BarChart3, Smartphone, RefreshCw, Package, DollarSign, Users, Check } from "lucide-react";

export default function Features() {
  return (
    <section id="benefits" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-800 mb-6 font-poppins">
            Stop Losing Money to 
            <span className="text-red-600"> Business Chaos</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto font-helvetica">
            Every day you delay is costing you thousands. Koristu One eliminates the pain points that are bleeding your business dry and stealing your peace of mind.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Business owner looking stressed at cluttered desk with papers" 
              className="rounded-2xl shadow-xl w-full h-auto" 
            />
          </div>
          <div>
            <h3 className="text-3xl font-bold text-neutral-800 mb-6 font-poppins">Are You Tired of Working 70+ Hour Weeks?</h3>
            <p className="text-lg text-neutral-600 mb-8 font-helvetica">
              Stop spending nights and weekends fighting with spreadsheets, chasing invoices, and putting out fires. Koristu One's intelligent automation handles routine tasks, communicates with customers automatically, and gives you instant visibility into every aspect of your business - so you can finally work ON your business, not IN it.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-red-50 p-2 rounded-lg mr-4 border-l-2 border-red-500">
                  <BarChart3 className="text-red-600" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-800 mb-1">Never Miss Another Opportunity</h4>
                  <p className="text-neutral-600">Intelligent automation sends follow-ups, alerts you to hot leads, and handles customer communications 24/7</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-red-50 p-2 rounded-lg mr-4 border-l-2 border-red-500">
                  <Smartphone className="text-red-600" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-800 mb-1">Run Your Business From Anywhere</h4>
                  <p className="text-neutral-600">Check sales, approve orders, monitor cash flow - all from your phone</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-red-50 p-2 rounded-lg mr-4 border-l-2 border-red-500">
                  <RefreshCw className="text-red-600" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-800 mb-1">Stop Losing Sleep Over Data</h4>
                  <p className="text-neutral-600">Smart workflows handle data entry, generate reports, and trigger actions automatically - your business runs itself</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8 hover:shadow-lg transition-shadow border border-red-200">
            <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
              <Package className="text-red-600 text-xl" />
            </div>
            <h3 className="text-xl font-bold text-neutral-800 mb-4">Stop Inventory Nightmares</h3>
            <p className="text-neutral-600 mb-6">
              Never again lose sales because you're out of stock or tie up cash in dead inventory. Smart automation predicts demand and handles reordering automatically.
            </p>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li className="flex items-center"><Check className="text-success mr-2" size={16} /> Predictive inventory management</li>
              <li className="flex items-center"><Check className="text-success mr-2" size={16} /> Automated supplier communications</li>
              <li className="flex items-center"><Check className="text-success mr-2" size={16} /> Smart reorder point alerts</li>
            </ul>
          </div>
          
          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8 hover:shadow-lg transition-shadow border border-red-200">
            <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
              <DollarSign className="text-red-600 text-xl" />
            </div>
            <h3 className="text-xl font-bold text-neutral-800 mb-4">End Financial Chaos</h3>
            <p className="text-neutral-600 mb-6">
              Stop staying up nights wondering if you'll make payroll. Get real-time profit visibility with automated financial workflows that handle everything from invoicing to tax preparation.
            </p>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li className="flex items-center"><Check className="text-success mr-2" size={16} /> Automated invoice generation</li>
              <li className="flex items-center"><Check className="text-success mr-2" size={16} /> Smart payment reminders</li>
              <li className="flex items-center"><Check className="text-success mr-2" size={16} /> Intelligent expense tracking</li>
            </ul>
          </div>
          
          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8 hover:shadow-lg transition-shadow border border-red-200">
            <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
              <Users className="text-red-600 text-xl" />
            </div>
            <h3 className="text-xl font-bold text-neutral-800 mb-4">Never Lose Another Customer</h3>
            <p className="text-neutral-600 mb-6">
              Stop losing customers to follow-up failures and poor service. Our intelligent automation handles all customer communications, turning every lead into loyal customers who buy again and again.
            </p>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li className="flex items-center"><Check className="text-success mr-2" size={16} /> AI-powered customer conversations</li>
              <li className="flex items-center"><Check className="text-success mr-2" size={16} /> Automated follow-up sequences</li>
              <li className="flex items-center"><Check className="text-success mr-2" size={16} /> Smart response suggestions</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
