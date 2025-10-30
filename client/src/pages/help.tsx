import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MessageCircle } from "lucide-react";

export default function Help() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Help & Support</h1>
        <p className="text-muted-foreground">
          Find answers to common questions or get in touch with us
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* FAQ Section */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
              <CardDescription>Common questions about using FoodBridge</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="donors-1">
                  <AccordionTrigger data-testid="faq-how-to-donate">
                    How do I donate food?
                  </AccordionTrigger>
                  <AccordionContent>
                    To donate food, click on "Donate Food" from your dashboard. Fill in the details about the food type, 
                    quantity, pickup location, and availability. Once submitted, nearby NGOs will be notified and can 
                    coordinate with you for collection.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="donors-2">
                  <AccordionTrigger data-testid="faq-food-types">
                    What types of food can I donate?
                  </AccordionTrigger>
                  <AccordionContent>
                    You can donate cooked meals, fresh vegetables and fruits, packaged food items, bakery products, 
                    and dairy items. Make sure the food is safe for consumption and properly stored until pickup. 
                    Please specify expiry details accurately.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="donors-3">
                  <AccordionTrigger data-testid="faq-pickup">
                    How long do I need to wait for pickup?
                  </AccordionTrigger>
                  <AccordionContent>
                    Most donations are collected within a few hours of posting. NGOs in your area receive immediate 
                    notifications and will contact you to coordinate pickup. You'll specify your available timeframe 
                    when posting the donation.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="ngos-1">
                  <AccordionTrigger data-testid="faq-register-ngo">
                    How do NGOs register on the platform?
                  </AccordionTrigger>
                  <AccordionContent>
                    NGOs can register by clicking "Register as NGO" and providing organization details including name, 
                    registration number, service area, and contact information. After registration, you'll receive 
                    notifications about nearby food donations.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="ngos-2">
                  <AccordionTrigger data-testid="faq-notifications">
                    How do NGOs get notified about donations?
                  </AccordionTrigger>
                  <AccordionContent>
                    NGOs receive notifications on their dashboard when new donations are posted within their service 
                    radius. You can view all available donations, see them on a map, and mark items for collection 
                    by contacting the donor.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="general-1">
                  <AccordionTrigger data-testid="faq-safety">
                    Is the food safe?
                  </AccordionTrigger>
                  <AccordionContent>
                    Donors are required to provide accurate information about food type, preparation time, and expiry. 
                    NGOs should assess food quality upon collection and use their judgment about distribution. We 
                    encourage all parties to follow food safety guidelines.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="general-2">
                  <AccordionTrigger data-testid="faq-cost">
                    Is there any cost to use FoodBridge?
                  </AccordionTrigger>
                  <AccordionContent>
                    No, FoodBridge is completely free for both donors and NGOs. Our mission is to reduce food waste 
                    and help those in need by making the process as accessible as possible.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        </div>

        {/* Contact Section */}
        <div className="space-y-6">
          {/* Emergency Contact */}
          <Card className="border-primary/50 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-lg">Emergency Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <div>
                  <div className="font-medium">24/7 Hotline</div>
                  <div className="text-sm text-muted-foreground" data-testid="text-hotline">
                    +1 800 FOOD-HELP
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <div>
                  <div className="font-medium">Email</div>
                  <div className="text-sm text-muted-foreground" data-testid="text-email">
                    support@foodbridge.org
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Form */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Send us a message</CardTitle>
              <CardDescription>We'll get back to you within 24 hours</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input 
                  id="name" 
                  placeholder="Your name" 
                  data-testid="input-contact-name"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="your@email.com"
                  data-testid="input-contact-email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea 
                  id="message" 
                  placeholder="How can we help you?" 
                  rows={4}
                  data-testid="input-contact-message"
                />
              </div>

              <Button className="w-full" data-testid="button-send-message">
                <MessageCircle className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </CardContent>
          </Card>

          {/* Resources */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start" data-testid="link-user-guide">
                User Guide
              </Button>
              <Button variant="outline" className="w-full justify-start" data-testid="link-ngo-resources">
                NGO Registration Resources
              </Button>
              <Button variant="outline" className="w-full justify-start" data-testid="link-food-safety">
                Food Safety Guidelines
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
