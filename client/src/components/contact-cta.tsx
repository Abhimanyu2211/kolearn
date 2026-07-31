import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormMessage, FormLabel } from "@/components/ui/form";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { insertLeadSchema } from "@shared/schema";
import { Rocket } from "lucide-react";
import { z } from "zod";

const consultationFormSchema = insertLeadSchema.extend({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().min(1, "Company name is required"),
  companySize: z.string().min(1, "Please select company size"),
  phone: z.string().min(1, "Phone number with country code is required"),
  captcha: z.string().min(1, "Please solve the puzzle"),
});

export default function ContactCTA() {
  const { toast } = useToast();
  
  // Generate random math problem
  const mathProblem = useMemo(() => {
    const operations = [
      { a: 2, b: 4, op: '+', answer: '6' },
      { a: 5, b: 3, op: '+', answer: '8' },
      { a: 7, b: 2, op: '+', answer: '9' },
      { a: 10, b: 5, op: '-', answer: '5' },
      { a: 8, b: 3, op: '-', answer: '5' },
      { a: 9, b: 4, op: '-', answer: '5' },
      { a: 3, b: 3, op: 'x', answer: '9' },
      { a: 4, b: 2, op: 'x', answer: '8' },
      { a: 5, b: 2, op: 'x', answer: '10' },
    ];
    const selected = operations[Math.floor(Math.random() * operations.length)];
    return selected;
  }, []);
  
  const [captchaAnswer, setCaptchaAnswer] = useState(mathProblem.answer);
  
  const form = useForm({
    resolver: zodResolver(consultationFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      company: "",
      companySize: "",
      phone: "",
      captcha: "",
    },
  });

  const consultationMutation = useMutation({
    mutationFn: async (data: z.infer<typeof consultationFormSchema>) => {
      // Verify captcha before submitting
      if (data.captcha !== captchaAnswer) {
        throw new Error("Incorrect answer to the security question. Please try again.");
      }
      // Remove captcha from submitted data
      const { captcha, ...submitData } = data;
      return await apiRequest("POST", "/api/consultation", submitData);
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "We'll contact you within 24 hours to discuss our services and pricing.",
      });
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit consultation request. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: z.infer<typeof consultationFormSchema>) => {
    consultationMutation.mutate(data);
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-primary to-primary-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Transform Your Business?
        </h2>
        <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
          Schedule a consultation to discover exactly how we can eliminate chaos, save 40+ hours per week, and increase profits by 25%. All services are customized and priced based on your needs.
        </p>
        
        <div className="mb-12">
          <Link href="/book-call">
            <Button 
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white px-6 sm:px-10 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
            >
              <Rocket className="mr-3" size={24} />
              SCHEDULE CONSULTATION
            </Button>
          </Link>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="text-left">
            <h3 className="text-2xl font-bold text-white mb-6">Your Business Transformation Starts Today</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center">
                <div className="bg-success/30 w-8 h-8 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold">1</span>
                </div>
                <span className="text-blue-100">Get instant access to Koristu One (30 seconds)</span>
              </div>
              
              <div className="flex items-center">
                <div className="bg-success/30 w-8 h-8 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold">2</span>
                </div>
                <span className="text-blue-100">See immediate results within 24 hours</span>
              </div>
              
              <div className="flex items-center">
                <div className="bg-success/30 w-8 h-8 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold">3</span>
                </div>
                <span className="text-blue-100">Get your weekends back in 30 days or your money back</span>
              </div>
            </div>
            
            <div className="text-blue-100 text-sm">
              <p className="mb-2">✓ 30-day money-back guarantee</p>
              <p className="mb-2">✓ Save 40+ hours per week</p>
              <p>✓ 25% profit increase guaranteed</p>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-neutral-800 mb-6">Get Your Life Back Today</h3>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input placeholder="First Name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input placeholder="Last Name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input type="email" placeholder="Work Email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input placeholder="Company Name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input type="tel" placeholder="Mobile with Country Code (e.g., +1 234 567 8900)" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="companySize"
                  render={({ field }) => (
                    <FormItem>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Company Size" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="1-10">1-10 employees</SelectItem>
                          <SelectItem value="11-50">11-50 employees</SelectItem>
                          <SelectItem value="51-200">51-200 employees</SelectItem>
                          <SelectItem value="200+">200+ employees</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="captcha"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-700">
                        Security Question: What is {mathProblem.a} {mathProblem.op} {mathProblem.b}?
                      </FormLabel>
                      <FormControl>
                        <Input 
                          type="text" 
                          placeholder="Enter answer" 
                          {...field}
                          autoComplete="off"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button 
                  type="submit" 
                  disabled={consultationMutation.isPending}
                  className="w-full bg-success hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition-colors"
                >
                  <Rocket className="mr-2" size={16} />
                  {consultationMutation.isPending ? "Submitting Request..." : "Request Consultation & Pricing"}
                </Button>
              </form>
            </Form>
            
            <p className="text-sm text-neutral-600 mt-4 text-center">
              By signing up, you agree to our <Link href="/terms"><span className="text-primary hover:underline cursor-pointer">Terms of Service</span></Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
