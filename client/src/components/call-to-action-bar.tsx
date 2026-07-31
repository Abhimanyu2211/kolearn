import { Button } from "@/components/ui/button";
import { ArrowRight, X } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function CallToActionBar() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="text-center sm:text-left">
              <p className="text-sm sm:text-base font-semibold mb-1">
                🔥 Limited Time: Free Business Transformation Audit
              </p>
              <p className="text-xs sm:text-sm opacity-90">
                Discover exactly where you're losing time and money. Book your 15-minute call now.
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 ml-4">
            <Link href="/book-call">
              <Button 
                size="sm"
                className="bg-white text-red-600 hover:bg-red-50 font-bold px-4 py-2 text-sm rounded-lg transition-colors"
              >
                <span className="hidden sm:inline">Book Free Call</span>
                <span className="sm:hidden">Book Call</span>
                <ArrowRight className="ml-1" size={16} />
              </Button>
            </Link>
            
            <button
              onClick={() => setIsVisible(false)}
              className="p-1 hover:bg-red-500 rounded transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}