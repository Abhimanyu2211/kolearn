import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const benefitSlides = [
  {
    id: 1,
    category: "Sales & Growth",
    title: "Turn every lead into revenue.",
    subtitle: "Never lose a deal again",
    description: "Smart automation tracks every interaction, reminds you when to follow up, and shows you exactly which leads are ready to buy. Your sales team becomes unstoppable.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&crop=center&auto=format&q=80",
    gradient: "from-blue-600 to-purple-600",
    bgColor: "bg-gradient-to-br from-blue-50 to-purple-50"
  },
  {
    id: 2,
    category: "Financial Control",
    title: "See your profit. Every day.",
    subtitle: "Real-time financial clarity",
    description: "Live dashboards show exactly where your money is going and coming from. Make decisions based on data, not guesswork. Know your profit margins before month-end.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&crop=center&auto=format&q=80",
    gradient: "from-green-600 to-emerald-600",
    bgColor: "bg-gradient-to-br from-green-50 to-emerald-50"
  },
  {
    id: 3,
    category: "Team Productivity",
    title: "Your team. In perfect sync.",
    subtitle: "End the coordination chaos",
    description: "Everyone knows what to do, when to do it, and how it connects to company goals. No more meetings about meetings. Just pure productivity.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop&crop=center&auto=format&q=80",
    gradient: "from-orange-600 to-red-600",
    bgColor: "bg-gradient-to-br from-orange-50 to-red-50"
  },
  {
    id: 4,
    category: "Customer Experience",
    title: "Happy customers. Loyal customers.",
    subtitle: "Support that actually supports",
    description: "Every customer interaction is tracked, every issue gets solved fast, and your support team has the tools to turn problems into opportunities.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop&crop=center&auto=format&q=80",
    gradient: "from-teal-600 to-cyan-600",
    bgColor: "bg-gradient-to-br from-teal-50 to-cyan-50"
  },
  {
    id: 5,
    category: "Operational Excellence",
    title: "Projects delivered. On time. On budget.",
    subtitle: "The chaos ends here",
    description: "Real-time project tracking, smart resource allocation, and early warning systems mean you deliver what you promise, when you promise it.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop&crop=center&auto=format&q=80",
    gradient: "from-purple-600 to-pink-600",
    bgColor: "bg-gradient-to-br from-purple-50 to-pink-50"
  }
];

export default function BenefitsSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % benefitSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % benefitSlides.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + benefitSlides.length) % benefitSlides.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  const currentBenefit = benefitSlides[currentSlide];

  return (
    <section className="py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            Experience the transformation.
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            See how Koristu One transforms every aspect of your business, one department at a time.
          </p>
        </div>

        {/* Main Slider */}
        <div className="relative">
          <div className={`${currentBenefit.bgColor} rounded-3xl overflow-hidden transition-all duration-700 ease-in-out`}>
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center lg:min-h-[600px]">
              {/* Content Side */}
              <div className="p-8 lg:p-16 order-2 lg:order-1">
                <div className="space-y-6">
                  <div className={`inline-block px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r ${currentBenefit.gradient}`}>
                    {currentBenefit.category}
                  </div>
                  
                  <div>
                    <h3 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4 leading-tight">
                      {currentBenefit.title}
                    </h3>
                    <p className={`text-xl font-semibold bg-gradient-to-r ${currentBenefit.gradient} bg-clip-text text-transparent mb-6`}>
                      {currentBenefit.subtitle}
                    </p>
                  </div>
                  
                  <p className="text-lg text-neutral-700 leading-relaxed max-w-lg">
                    {currentBenefit.description}
                  </p>
                  
                  <div className="pt-4">
                    <button className={`px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r ${currentBenefit.gradient} hover:opacity-90 transition-opacity`}>
                      See How It Works
                    </button>
                  </div>
                </div>
              </div>

              {/* Image Side */}
              <div className="relative order-1 lg:order-2 h-96 lg:h-full">
                <div className="absolute inset-0 p-8 lg:p-16">
                  <div className="relative h-full rounded-2xl overflow-hidden shadow-2xl">
                    <img 
                      src={currentBenefit.image}
                      alt={currentBenefit.title}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${currentBenefit.gradient} opacity-20`}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button 
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-colors z-10"
          >
            <ChevronLeft className="text-neutral-700" size={24} />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-colors z-10"
          >
            <ChevronRight className="text-neutral-700" size={24} />
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center mt-12 space-x-3">
          {benefitSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? `bg-gradient-to-r ${currentBenefit.gradient} scale-125` 
                  : 'bg-neutral-300 hover:bg-neutral-400'
              }`}
            />
          ))}
        </div>

        {/* Progress Bar */}
        <div className="mt-8 max-w-md mx-auto">
          <div className="w-full bg-neutral-200 rounded-full h-1">
            <div 
              className={`h-1 rounded-full bg-gradient-to-r ${currentBenefit.gradient} transition-all duration-300`}
              style={{ width: `${((currentSlide + 1) / benefitSlides.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}