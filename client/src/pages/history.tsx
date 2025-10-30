import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, Calendar, MapPin, CheckCircle2, Clock } from "lucide-react";
import type { Donation } from "@shared/schema";

export default function History() {
  const { user } = useAuth();
  const isDonor = user?.userType === "donor";

  const { data: donations, isLoading } = useQuery<Donation[]>({
    queryKey: isDonor ? ["/api/donations"] : ["/api/donations/collected"],
  });

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { label: string; variant: "default" | "secondary" | "outline"; icon: any }> = {
      available: { label: "Available", variant: "default", icon: Clock },
      collected: { label: "Collected", variant: "secondary", icon: CheckCircle2 },
      expired: { label: "Expired", variant: "outline", icon: Clock },
    };
    const config = variants[status] || variants.available;
    const Icon = config.icon;
    return (
      <Badge variant={config.variant} data-testid={`badge-status-${status}`} className="gap-1">
        <Icon className="w-3 h-3" />
        {config.label}
      </Badge>
    );
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">
          {isDonor ? "My Donation History" : "Collection History"}
        </h1>
        <p className="text-muted-foreground">
          {isDonor 
            ? "Track all your food donations and their impact"
            : "View all food donations you've collected"
          }
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-24 bg-muted rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : donations && donations.length > 0 ? (
        <div className="space-y-6">
          {/* Timeline */}
          <div className="relative space-y-6">
            {donations.map((donation, index) => (
              <div key={donation.id} className="relative pl-8" data-testid={`history-item-${donation.id}`}>
                {/* Timeline line */}
                {index !== donations.length - 1 && (
                  <div className="absolute left-[11px] top-8 bottom-0 w-0.5 bg-border" />
                )}
                
                {/* Timeline dot */}
                <div className="absolute left-0 top-2 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-primary-foreground" />
                </div>

                <Card className="hover-elevate">
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <CardTitle className="text-xl" data-testid={`text-food-type-${donation.id}`}>
                            {donation.foodType}
                          </CardTitle>
                          {getStatusBadge(donation.status)}
                        </div>
                        <CardDescription className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>
                            Posted on {new Date(donation.createdAt!).toLocaleDateString()}
                          </span>
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {donation.description && (
                      <p className="text-sm text-muted-foreground">
                        {donation.description}
                      </p>
                    )}

                    <div className="grid sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="font-medium mb-1">Quantity</div>
                        <div className="text-muted-foreground flex items-center gap-2">
                          <Package className="w-4 h-4" />
                          <span data-testid={`text-quantity-${donation.id}`}>{donation.quantity}</span>
                        </div>
                      </div>

                      <div>
                        <div className="font-medium mb-1">Location</div>
                        <div className="text-muted-foreground flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span data-testid={`text-city-${donation.id}`}>{donation.city}</span>
                        </div>
                      </div>

                      <div>
                        <div className="font-medium mb-1">Available Period</div>
                        <div className="text-muted-foreground">
                          {new Date(donation.availableFrom).toLocaleDateString()} -{' '}
                          {new Date(donation.availableUntil).toLocaleDateString()}
                        </div>
                      </div>

                      {donation.collectedAt && (
                        <div>
                          <div className="font-medium mb-1">Collected On</div>
                          <div className="text-muted-foreground">
                            {new Date(donation.collectedAt).toLocaleDateString()}
                          </div>
                        </div>
                      )}
                    </div>

                    {donation.status === "collected" && (
                      <div className="pt-2 border-t">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 text-primary" />
                          <span className="font-medium">
                            {isDonor 
                              ? "Successfully collected and distributed to those in need"
                              : "Successfully collected"
                            }
                          </span>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          {/* Summary Card */}
          <Card className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-primary/20">
            <CardContent className="p-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold" data-testid="summary-total">
                    {donations.length}
                  </div>
                  <div className="text-sm text-muted-foreground">Total</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary" data-testid="summary-collected">
                    {donations.filter(d => d.status === "collected").length}
                  </div>
                  <div className="text-sm text-muted-foreground">Collected</div>
                </div>
                <div>
                  <div className="text-2xl font-bold" data-testid="summary-active">
                    {donations.filter(d => d.status === "available").length}
                  </div>
                  <div className="text-sm text-muted-foreground">Active</div>
                </div>
                <div>
                  <div className="text-2xl font-bold" data-testid="summary-impact">
                    {donations.filter(d => d.status === "collected").length * 5}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {isDonor ? "Meals Served" : "People Helped"}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
            <Package className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="font-semibold mb-2">No history yet</h3>
            <p className="text-sm text-muted-foreground">
              {isDonor 
                ? "Your donation history will appear here once you make your first donation."
                : "Your collection history will appear here once you collect your first donation."
              }
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
