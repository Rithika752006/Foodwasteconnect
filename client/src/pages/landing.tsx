import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Users, MapPin, TrendingUp } from "lucide-react";
import heroImage from "@assets/generated_images/Community_food_distribution_hero_image_9be8cfc8.png";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Connect Food Donors with Those in Need
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Bridge the gap between food waste and hunger. Join our platform to donate surplus food or collect donations for your community.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="px-8 py-6 text-lg font-semibold w-full sm:w-auto"
              onClick={() => window.location.href = "/api/login"}
              data-testid="button-register-donor"
            >
              Register as Donor
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="px-8 py-6 text-lg font-semibold bg-background/20 backdrop-blur-sm border-2 border-white/80 text-white hover:bg-background/30 w-full sm:w-auto"
              onClick={() => window.location.href = "/api/login"}
              data-testid="button-register-ngo"
            >
              Register as NGO
            </Button>
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-white/90 text-sm">
            <div className="flex items-center gap-2" data-testid="stat-meals">
              <Package className="w-5 h-5" />
              <span>10,000+ Meals Saved</span>
            </div>
            <div className="flex items-center gap-2" data-testid="stat-ngos">
              <Users className="w-5 h-5" />
              <span>150+ NGOs Active</span>
            </div>
            <div className="flex items-center gap-2" data-testid="stat-cities">
              <MapPin className="w-5 h-5" />
              <span>25+ Cities Served</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 md:py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">How It Works</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Simple steps to reduce food waste and help those in need
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Donor Flow */}
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-primary">For Donors</h3>
              <div className="space-y-4">
                {[
                  { num: "1", title: "Sign Up", desc: "Create your donor account in seconds" },
                  { num: "2", title: "Report Food", desc: "Enter details about available food, quantity, and pickup location" },
                  { num: "3", title: "Get Matched", desc: "Nearby NGOs will be notified automatically" },
                  { num: "4", title: "Make Impact", desc: "Track your donations and see the difference you make" }
                ].map((step) => (
                  <Card key={step.num} className="p-4 hover-elevate" data-testid={`card-donor-step-${step.num}`}>
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                        {step.num}
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{step.title}</h4>
                        <p className="text-sm text-muted-foreground">{step.desc}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* NGO Flow */}
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-primary">For NGOs</h3>
              <div className="space-y-4">
                {[
                  { num: "1", title: "Register", desc: "Create your NGO profile with service area" },
                  { num: "2", title: "Get Alerts", desc: "Receive notifications for nearby food donations" },
                  { num: "3", title: "Collect Food", desc: "Coordinate pickup with donors quickly" },
                  { num: "4", title: "Serve Community", desc: "Distribute food to those who need it most" }
                ].map((step) => (
                  <Card key={step.num} className="p-4 hover-elevate" data-testid={`card-ngo-step-${step.num}`}>
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                        {step.num}
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{step.title}</h4>
                        <p className="text-sm text-muted-foreground">{step.desc}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Metrics Section */}
      <section className="py-16 md:py-20 px-4 bg-card">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Impact</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Package, label: "Meals Saved", value: "10,245", testId: "metric-meals" },
              { icon: Users, label: "People Fed", value: "8,500+", testId: "metric-people" },
              { icon: MapPin, label: "Active NGOs", value: "152", testId: "metric-active-ngos" },
              { icon: TrendingUp, label: "Waste Reduced", value: "2.5 Tons", testId: "metric-waste" }
            ].map((metric) => (
              <Card key={metric.label} className="p-6 text-center hover-elevate" data-testid={metric.testId}>
                <CardContent className="pt-6">
                  <metric.icon className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <div className="text-3xl font-bold mb-2">{metric.value}</div>
                  <div className="text-sm text-muted-foreground">{metric.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div 
                className="h-64 md:h-auto bg-cover bg-center"
                style={{ backgroundImage: `url(${heroImage})` }}
              />
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <h2 className="text-3xl font-bold mb-4">Get Started Today</h2>
                <p className="text-muted-foreground mb-6">
                  Join thousands of donors and NGOs working together to eliminate food waste and fight hunger in our communities.
                </p>
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto px-8 py-6 text-lg font-semibold"
                  onClick={() => window.location.href = "/api/login"}
                  data-testid="button-cta-start"
                >
                  Start Making a Difference
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t bg-card">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>&copy; 2024 FoodBridge. Connecting donors with those in need.</p>
        </div>
      </footer>
    </div>
  );
}
