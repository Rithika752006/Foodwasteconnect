import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Package, TrendingUp, MapPin, Clock, Bell } from "lucide-react";
import type { Donation } from "@shared/schema";
import { useLocation } from "wouter";

export default function NgoDashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  const { data: allDonations, isLoading } = useQuery<Donation[]>({
    queryKey: ["/api/donations/available"],
  });

  const { data: myCollections } = useQuery<Donation[]>({
    queryKey: ["/api/donations/collected"],
  });

  const availableDonations = allDonations?.filter(d => d.status === "available") || [];
  const totalCollections = myCollections?.length || 0;

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2" data-testid="text-welcome">
          Welcome, {user?.firstName}!
        </h1>
        <p className="text-muted-foreground">
          Find available food donations in your area and coordinate collection.
        </p>
      </div>

      {/* Alert Banner */}
      {availableDonations.length > 0 && (
        <Card className="border-primary/50 bg-primary/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-primary" />
              <div className="flex-1">
                <p className="font-medium" data-testid="text-alert">
                  {availableDonations.length} new food donation{availableDonations.length !== 1 ? 's' : ''} available in your area
                </p>
                <p className="text-sm text-muted-foreground">
                  Act quickly to collect and distribute to those in need
                </p>
              </div>
              <Button 
                onClick={() => setLocation("/ngos")}
                data-testid="button-view-donations"
              >
                View All
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="hover-elevate" data-testid="card-stat-available">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Now</CardTitle>
            <Package className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-stat-available">{availableDonations.length}</div>
            <p className="text-xs text-muted-foreground">Donations ready for pickup</p>
          </CardContent>
        </Card>

        <Card className="hover-elevate" data-testid="card-stat-collected">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Collections</CardTitle>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-stat-collected">{totalCollections}</div>
            <p className="text-xs text-muted-foreground">Successfully collected</p>
          </CardContent>
        </Card>

        <Card className="hover-elevate" data-testid="card-stat-impact">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">People Served</CardTitle>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-stat-impact">{totalCollections * 5}</div>
            <p className="text-xs text-muted-foreground">Estimated meals distributed</p>
          </CardContent>
        </Card>
      </div>

      {/* Available Donations List */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Available Food Donations</h2>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setLocation("/ngos")}
            data-testid="button-view-map"
          >
            View on Map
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
        ) : availableDonations.length > 0 ? (
          <div className="grid gap-4">
            {availableDonations.slice(0, 5).map((donation) => (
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
                        <Badge data-testid={`badge-status-${donation.id}`}>Available</Badge>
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
                            Until {new Date(donation.availableUntil).toLocaleDateString()} at{' '}
                            {new Date(donation.availableUntil).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <Button
                      onClick={() => setLocation("/ngos")}
                      data-testid={`button-view-details-${donation.id}`}
                    >
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <Package className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="font-semibold mb-2">No donations available</h3>
              <p className="text-sm text-muted-foreground">
                Check back later for new food donations in your area.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
