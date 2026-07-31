import { useState, useEffect } from "react";
import { X, ArrowLeft, ArrowRight, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TourStep {
  id: number;
  title: string;
  description: string;
  highlight: string;
  image: string;
  position: "center" | "left" | "right";
}

const tourSteps: TourStep[] = [
  {
    id: 1,
    title: "Welcome to Koristu One",
    description: "Your complete business operating system. Let's take a quick tour to see how it transforms your daily operations.",
    highlight: "Start your transformation journey",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    position: "center"
  },
  {
    id: 2,
    title: "Sales Pipeline That Sells Itself",
    description: "Watch leads flow automatically through your pipeline. Smart follow-ups, lead scoring, and deal tracking that never lets opportunities slip away.",
    highlight: "47% more deals closed automatically",
    image: "https://images.unsplash.com/photo-1553028826-f4804382-d1c0-4b80-8b90-6e0e65a9c9f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    position: "left"
  },
  {
    id: 3,
    title: "Live Financial Dashboard",
    description: "See your profit margins, cash flow, and expenses in real-time. No more waiting for month-end reports to know where you stand.",
    highlight: "Know your profit every single day",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21-e6e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    position: "right"
  },
  {
    id: 4,
    title: "Team Coordination Made Simple",
    description: "Everyone knows what to do, when to do it, and how it connects to company goals. Project timelines, resource allocation, and progress tracking in one view.",
    highlight: "89% of projects delivered on time",
    image: "https://images.unsplash.com/photo-1522202176988-66273f1ca9e6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    position: "center"
  },
  {
    id: 5,
    title: "Customer Support That Scales",
    description: "Turn support tickets into loyalty opportunities. Centralized ticketing, knowledge base, and satisfaction tracking that grows with your business.",
    highlight: "67% faster resolution times",
    image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    position: "left"
  },
  {
    id: 6,
    title: "Ready to Transform Your Business?",
    description: "You've seen how Koristu One eliminates chaos and creates clarity. Book a 15-minute call to get your personalized implementation roadmap.",
    highlight: "Start your transformation today",
    image: "https://images.unsplash.com/photo-1552664730-d307ca8bb620?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    position: "center"
  }
];

interface ProductTourProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductTour({ isOpen, onClose }: ProductTourProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying || !isOpen) return;
    
    const timer = setInterval(() => {
      if (currentStep < tourSteps.length - 1) {
        setCurrentStep(prev => prev + 1);
      } else {
        setIsPlaying(false);
      }
    }, 8000);

    return () => clearInterval(timer);
  }, [currentStep, isPlaying, isOpen]);

  const nextStep = () => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const goToStep = (step: number) => {
    setCurrentStep(step);
    setIsPlaying(false);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  if (!isOpen) return null;

  const current = tourSteps[currentStep];
  const isLastStep = currentStep === tourSteps.length - 1;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-200">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-bold text-neutral-900">Product Tour</h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={togglePlayPause}
                className="flex items-center space-x-2 px-3 py-1 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                <span className="text-sm font-medium">{isPlaying ? 'Pause' : 'Auto-play'}</span>
              </button>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
          >
            <X size={20} className="text-neutral-500" />
          </button>
        </div>

        {/* Content */}
        <div className="relative">
          <div className={`grid ${current.position === 'center' ? 'grid-cols-1' : 'lg:grid-cols-2'} gap-6 lg:gap-8 p-4 sm:p-8 lg:min-h-[500px]`}>
            {/* Text Content */}
            <div className={`flex flex-col justify-center ${current.position === 'right' ? 'lg:order-2' : ''} ${current.position === 'center' ? 'text-center max-w-3xl mx-auto' : ''}`}>
              <div className="space-y-6">
                <div>
                  <div className="inline-block px-3 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold rounded-full mb-4">
                    Step {current.id} of {tourSteps.length}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                    {current.title}
                  </h3>
                  <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
                    {current.description}
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
                  <p className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {current.highlight}
                  </p>
                </div>

                {isLastStep && (
                  <div className="pt-4">
                    <Button 
                      onClick={onClose}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity"
                    >
                      Book Your Strategy Call
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Image Content */}
            {current.position !== 'center' && (
              <div className={`flex items-center justify-center ${current.position === 'right' ? 'lg:order-1' : ''}`}>
                <div className="relative w-full max-w-md">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                    <img 
                      src={current.image}
                      alt={current.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent"></div>
                  </div>
                </div>
              </div>
            )}

            {/* Center layout image */}
            {current.position === 'center' && (
              <div className="mt-8">
                <div className="relative max-w-2xl mx-auto">
                  <div className="aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl">
                    <img 
                      src={current.image}
                      alt={current.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent"></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-neutral-200 bg-neutral-50">
          {/* Navigation */}
          <div className="flex items-center space-x-4">
            <button
              onClick={prevStep}
              disabled={currentStep === 0}
              className="flex items-center space-x-2 px-4 py-2 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft size={16} />
              <span>Previous</span>
            </button>
            
            <button
              onClick={nextStep}
              disabled={currentStep === tourSteps.length - 1}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
            >
              <span>Next</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Step Indicators */}
          <div className="flex items-center space-x-2">
            {tourSteps.map((_, index) => (
              <button
                key={index}
                onClick={() => goToStep(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentStep 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 scale-125' 
                    : index < currentStep
                    ? 'bg-blue-300'
                    : 'bg-neutral-300 hover:bg-neutral-400'
                }`}
              />
            ))}
          </div>

          {/* Progress */}
          <div className="text-sm text-neutral-500">
            {currentStep + 1} of {tourSteps.length}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-neutral-200 h-1">
          <div 
            className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-500"
            style={{ width: `${((currentStep + 1) / tourSteps.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}

// Tour Trigger Component
export function TourTrigger() {
  const [isTourOpen, setIsTourOpen] = useState(false);

  return (
    <>
      <Button
        onClick={() => setIsTourOpen(true)}
        variant="outline"
        className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-xl font-semibold transition-colors"
      >
        <Play className="mr-2" size={18} />
        Take the Tour
      </Button>
      
      <ProductTour 
        isOpen={isTourOpen} 
        onClose={() => setIsTourOpen(false)} 
      />
    </>
  );
}