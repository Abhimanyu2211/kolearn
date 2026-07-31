import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import Home from "@/pages/home";
import About from "@/pages/about";
import Services from "@/pages/services";
import Features from "@/pages/features";
import Industries from "@/pages/industries";
import Manufacturing from "@/pages/industries/manufacturing";
import Retail from "@/pages/industries/retail";
import Healthcare from "@/pages/industries/healthcare";
import Education from "@/pages/industries/education";
import Construction from "@/pages/industries/construction";
import ProfessionalServices from "@/pages/industries/services";
import Food from "@/pages/industries/food";
import Distribution from "@/pages/industries/distribution";
import Jewellery from "@/pages/industries/jewellery";
import HowItWorks from "@/pages/how-it-works";
import Results from "@/pages/results";
import Contact from "@/pages/contact";
import BookCall from "@/pages/book-call";
import Privacy from "@/pages/privacy";
import Terms from "@/pages/terms";
import NotFound from "@/pages/not-found";

function Router() {
  const [location] = useLocation();

  // Scroll to top when route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/features" component={Features} />
      <Route path="/industries" component={Industries} />
      <Route path="/industries/manufacturing" component={Manufacturing} />
      <Route path="/industries/retail" component={Retail} />
      <Route path="/industries/healthcare" component={Healthcare} />
      <Route path="/industries/education" component={Education} />
      <Route path="/industries/construction" component={Construction} />
      <Route path="/industries/services" component={ProfessionalServices} />
      <Route path="/industries/food" component={Food} />
      <Route path="/industries/distribution" component={Distribution} />
      <Route path="/industries/jewellery" component={Jewellery} />
      <Route path="/how-it-works" component={HowItWorks} />
      <Route path="/results" component={Results} />
      <Route path="/contact" component={Contact} />
      <Route path="/book-call" component={BookCall} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
