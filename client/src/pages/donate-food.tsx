import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useLocation } from "wouter";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { insertDonationSchema } from "@shared/schema";
import { z } from "zod";

const formSchema = insertDonationSchema.extend({
  foodType: z.string().min(1, "Please select or enter food type"),
  quantity: z.string().min(1, "Please enter quantity"),
  pickupAddress: z.string().min(5, "Please enter a valid address"),
  city: z.string().min(2, "Please enter city"),
  contactPhone: z.string().min(10, "Please enter a valid phone number"),
  availableFrom: z.string().min(1, "Please select start time"),
  availableUntil: z.string().min(1, "Please select end time"),
});

type FormData = z.infer<typeof formSchema>;

const FOOD_TYPES = [
  "Cooked Meals",
  "Fresh Vegetables",
  "Fresh Fruits",
  "Packaged Food",
  "Bakery Items",
  "Dairy Products",
  "Other"
];

export default function DonateFood() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      donorId: user?.id || "",
      foodType: "",
      quantity: "",
      description: "",
      pickupAddress: "",
      city: "",
      contactPhone: user?.phone || "",
      availableFrom: "",
      availableUntil: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: FormData) => {
      return await apiRequest("POST", "/api/donations", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/donations"] });
      toast({
        title: "Success!",
        description: "Your food donation has been posted. Nearby NGOs will be notified.",
      });
      setLocation("/");
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit donation. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    mutation.mutate(data);
  };

  const nextStep = async () => {
    let fieldsToValidate: (keyof FormData)[] = [];
    
    if (step === 1) {
      fieldsToValidate = ["foodType", "quantity", "description"];
    } else if (step === 2) {
      fieldsToValidate = ["pickupAddress", "city"];
    } else if (step === 3) {
      fieldsToValidate = ["availableFrom", "availableUntil", "contactPhone"];
    }

    const result = await form.trigger(fieldsToValidate);
    if (result) {
      setStep(step + 1);
    }
  };

  const steps = [
    { num: 1, title: "Food Details", desc: "What are you donating?" },
    { num: 2, title: "Location", desc: "Where can it be collected?" },
    { num: 3, title: "Timing & Contact", desc: "When is it available?" },
    { num: 4, title: "Review & Submit", desc: "Confirm your donation" },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Button 
        variant="ghost" 
        className="mb-6"
        onClick={() => setLocation("/")}
        data-testid="button-back"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Dashboard
      </Button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Donate Food</h1>
        <p className="text-muted-foreground">
          Report available food and help us connect it with those in need
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          {steps.map((s, idx) => (
            <div key={s.num} className="flex items-center flex-1">
              <div className={`flex items-center ${idx < steps.length - 1 ? 'flex-1' : ''}`}>
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    step >= s.num 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-muted text-muted-foreground'
                  }`}
                  data-testid={`step-indicator-${s.num}`}
                >
                  {step > s.num ? <CheckCircle2 className="w-5 h-5" /> : s.num}
                </div>
                {idx < steps.length - 1 && (
                  <div 
                    className={`h-1 flex-1 mx-2 ${
                      step > s.num ? 'bg-primary' : 'bg-muted'
                    }`}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs">
          {steps.map((s) => (
            <div key={s.num} className="text-center" style={{ width: '25%' }}>
              <div className="font-medium">{s.title}</div>
              <div className="text-muted-foreground hidden sm:block">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{steps[step - 1].title}</CardTitle>
              <CardDescription>{steps[step - 1].desc}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {step === 1 && (
                <>
                  <FormField
                    control={form.control}
                    name="foodType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Food Type *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-food-type">
                              <SelectValue placeholder="Select food type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {FOOD_TYPES.map((type) => (
                              <SelectItem key={type} value={type}>
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormDescription>Select the type of food you're donating</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="quantity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Quantity *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="e.g., 10 plates, 5 kg, 20 servings" 
                            {...field}
                            data-testid="input-quantity"
                          />
                        </FormControl>
                        <FormDescription>Approximate quantity or number of servings</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description (Optional)</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Additional details about the food (ingredients, packaging, etc.)"
                            className="resize-none"
                            rows={4}
                            {...field}
                            data-testid="input-description"
                          />
                        </FormControl>
                        <FormDescription>Any additional information that might be helpful</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>
              )}

              {step === 2 && (
                <>
                  <FormField
                    control={form.control}
                    name="pickupAddress"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Pickup Address *</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Enter full address with landmarks"
                            className="resize-none"
                            rows={3}
                            {...field}
                            data-testid="input-address"
                          />
                        </FormControl>
                        <FormDescription>Where can the food be collected from?</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>City *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Enter city name" 
                            {...field}
                            data-testid="input-city"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>
              )}

              {step === 3 && (
                <>
                  <FormField
                    control={form.control}
                    name="availableFrom"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Available From *</FormLabel>
                        <FormControl>
                          <Input 
                            type="datetime-local"
                            {...field}
                            data-testid="input-available-from"
                          />
                        </FormControl>
                        <FormDescription>When will the food be ready for pickup?</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="availableUntil"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Available Until *</FormLabel>
                        <FormControl>
                          <Input 
                            type="datetime-local"
                            {...field}
                            data-testid="input-available-until"
                          />
                        </FormControl>
                        <FormDescription>When does it need to be collected by?</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="contactPhone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Contact Phone *</FormLabel>
                        <FormControl>
                          <Input 
                            type="tel"
                            placeholder="+1 234 567 8900" 
                            {...field}
                            data-testid="input-phone"
                          />
                        </FormControl>
                        <FormDescription>Phone number for NGOs to coordinate pickup</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <div className="rounded-lg border p-4 space-y-3">
                    <h3 className="font-semibold">Food Details</h3>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="text-muted-foreground">Type:</div>
                      <div className="font-medium" data-testid="review-food-type">{form.getValues("foodType")}</div>
                      <div className="text-muted-foreground">Quantity:</div>
                      <div className="font-medium" data-testid="review-quantity">{form.getValues("quantity")}</div>
                    </div>
                    {form.getValues("description") && (
                      <>
                        <div className="text-muted-foreground text-sm">Description:</div>
                        <div className="text-sm">{form.getValues("description")}</div>
                      </>
                    )}
                  </div>

                  <div className="rounded-lg border p-4 space-y-3">
                    <h3 className="font-semibold">Location</h3>
                    <div className="text-sm space-y-1">
                      <div data-testid="review-address">{form.getValues("pickupAddress")}</div>
                      <div className="text-muted-foreground" data-testid="review-city">{form.getValues("city")}</div>
                    </div>
                  </div>

                  <div className="rounded-lg border p-4 space-y-3">
                    <h3 className="font-semibold">Availability & Contact</h3>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="text-muted-foreground">From:</div>
                      <div className="font-medium">
                        {new Date(form.getValues("availableFrom")).toLocaleString()}
                      </div>
                      <div className="text-muted-foreground">Until:</div>
                      <div className="font-medium">
                        {new Date(form.getValues("availableUntil")).toLocaleString()}
                      </div>
                      <div className="text-muted-foreground">Phone:</div>
                      <div className="font-medium" data-testid="review-phone">{form.getValues("contactPhone")}</div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              data-testid="button-previous"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            {step < 4 ? (
              <Button
                type="button"
                onClick={nextStep}
                data-testid="button-next"
              >
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={mutation.isPending}
                data-testid="button-submit"
              >
                {mutation.isPending ? "Submitting..." : "Submit Donation"}
              </Button>
            )}
          </div>
        </form>
      </Form>
    </div>
  );
}
