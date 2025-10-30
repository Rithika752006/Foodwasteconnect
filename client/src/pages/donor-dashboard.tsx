import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Package, TrendingUp, Users, Plus, Clock, MapPin } from "lucide-react";
import type { Donation } from "@shared/schema";
import { useLocation } from "wouter";

export default function DonorDashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  const { data: donations, isLoading } = useQuery<Donation[]>({
    queryKey: ["/api/donations"],
  });

  const activeDonations = donations?.filter(d => d.status === "available") || [];
  const totalDonations = donations?.length || 0;
  const collectedDonations = donations?.filter(d => d.status === "collected").length || 0;

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { label: string; variant: "default" | "secondary" | "outline" | "destructive" }> = {
      available: { label: "Available", variant: "default" },
      collected: { label: "Collected", variant: "secondary" },
      expired: { label: "Expired", variant: "outline" },
    };
    const config = variants[status] || variants.available;
    return <Badge variant={config.variant} data-testid={`badge-status-${status}`}>{config.label}</Badge>;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2" data-testid="text-welcome">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-muted-foreground">
          Thank you for helping reduce food waste and fight hunger in your community.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="hover-elevate" data-testid="card-stat-total">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Donations</CardTitle>
            <Package className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-stat-total">{totalDonations}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card className="hover-elevate" data-testid="card-stat-collected">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Meals Provided</CardTitle>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-stat-collected">{collectedDonations}</div>
            <p className="text-xs text-muted-foreground">Successfully collected</p>
          </CardContent>
        </Card>

        <Card className="hover-elevate" data-testid="card-stat-active">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Donations</CardTitle>
            <Users className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-stat-active">{activeDonations.length}</div>
            <p className="text-xs text-muted-foreground">Awaiting collection</p>
          </CardContent>
        </Card>
      </div>

      {/* Primary Action Card */}
      <Card className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-primary/20">
        <CardHeader>
          <CardTitle className="text-xl">Report Available Food</CardTitle>
          <CardDescription>
            Have leftover food? Report it now and help feed those in need.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button 
            size="lg" 
            className="w-full sm:w-auto"
            onClick={() => setLocation("/donate")}
            data-testid="button-donate-food"
          >
            <Plus className="w-5 h-5 mr-2" />
            Donate Food Now
          </Button>
        </CardContent>
      </Card>

      {/* Recent Donations */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Recent Donations</h2>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setLocation("/history")}
            data-testid="button-view-all"
          >
            View All
          </Button>
        </div>

        {isLoading ? (
          <div className="grid gap-4">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-20 bg-muted rounded" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : donations && donations.length > 0 ? (
          <div className="grid gap-4">
            {donations.slice(0, 4).map((donation) => (
              <Card key={donation.id} className="hover-elevate" data-testid={`card-donation-${donation.id}`}>
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-semibold text-lg" data-testid={`text-food-type-${donation.id}`}>
                            {donation.foodType}
                          </h3>
                          <p className="text-sm text-muted-foreground" data-testid={`text-quantity-${donation.id}`}>
                            Quantity: {donation.quantity}
                          </p>
                        </div>
                        {getStatusBadge(donation.status)}
                      </div>
                      
                      {donation.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {donation.description}
                        </p>
                      )}
                      
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{donation.city}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>
                            Until {new Date(donation.availableUntil).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <Package className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="font-semibold mb-2">No donations yet</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Start making a difference by reporting your first food donation.
              </p>
              <Button onClick={() => setLocation("/donate")} data-testid="button-first-donation">
                <Plus className="w-4 h-4 mr-2" />
                Make Your First Donation
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
