import { useEffect, useRef, useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Clock, Package, Phone, List, Map as MapIcon } from "lucide-react";
import type { Donation } from "@shared/schema";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

// Fix for default marker icons in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function NgoListing() {
  const { user } = useAuth();
  const { toast } = useToast();
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [selectedDonation, setSelectedDonation] = useState<Donation | null>(null);

  const isNgo = user?.userType === "ngo";

  const { data: donations, isLoading } = useQuery<Donation[]>({
    queryKey: ["/api/donations/available"],
  });

  const collectMutation = useMutation({
    mutationFn: async (donationId: string) => {
      return await apiRequest("POST", `/api/donations/${donationId}/collect`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/donations/available"] });
      queryClient.invalidateQueries({ queryKey: ["/api/donations/collected"] });
      toast({
        title: "Success!",
        description: "Donation marked for collection. Please coordinate with the donor.",
      });
      setSelectedDonation(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to mark donation for collection.",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (mapContainerRef.current && !mapRef.current && donations && donations.length > 0) {
      // Initialize map
      const map = L.map(mapContainerRef.current).setView([28.6139, 77.2090], 12); // Default to Delhi
      
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      mapRef.current = map;

      // Add markers for donations
      donations.forEach((donation) => {
        if (donation.latitude && donation.longitude) {
          const marker = L.marker([donation.latitude, donation.longitude]).addTo(map);
          marker.bindPopup(`
            <div style="min-width: 200px;">
              <h3 style="font-weight: bold; margin-bottom: 4px;">${donation.foodType}</h3>
              <p style="margin: 2px 0; font-size: 14px;">Quantity: ${donation.quantity}</p>
              <p style="margin: 2px 0; font-size: 14px;">${donation.city}</p>
            </div>
          `);

          marker.on("click", () => {
            setSelectedDonation(donation);
          });
        }
      });

      // Fit bounds to show all markers
      if (donations.some(d => d.latitude && d.longitude)) {
        const bounds = L.latLngBounds(
          donations
            .filter(d => d.latitude && d.longitude)
            .map(d => [d.latitude!, d.longitude!] as [number, number])
        );
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [donations]);

  const handleCollect = (donationId: string) => {
    collectMutation.mutate(donationId);
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">
          {isNgo ? "Available Food Donations" : "Find NGOs"}
        </h1>
        <p className="text-muted-foreground">
          {isNgo 
            ? "Browse and collect available food donations in your area"
            : "Connect with NGOs collecting food donations"
          }
        </p>
      </div>

      <Tabs defaultValue="list" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="list" data-testid="tab-list">
            <List className="w-4 h-4 mr-2" />
            List View
          </TabsTrigger>
          <TabsTrigger value="map" data-testid="tab-map">
            <MapIcon className="w-4 h-4 mr-2" />
            Map View
          </TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-4">
          {isLoading ? (
            <div className="grid gap-4">
              {[...Array(3)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-24 bg-muted rounded" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : donations && donations.length > 0 ? (
            <div className="grid gap-4">
              {donations.map((donation) => (
                <Card key={donation.id} className="hover-elevate" data-testid={`card-donation-${donation.id}`}>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2" data-testid={`text-food-type-${donation.id}`}>
                          {donation.foodType}
                        </CardTitle>
                        <CardDescription className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Package className="w-4 h-4" />
                            <span data-testid={`text-quantity-${donation.id}`}>Quantity: {donation.quantity}</span>
                          </div>
                        </CardDescription>
                      </div>
                      <Badge data-testid={`badge-available-${donation.id}`}>Available</Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {donation.description && (
                      <p className="text-sm text-muted-foreground">
                        {donation.description}
                      </p>
                    )}

                    <div className="grid sm:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-muted-foreground" />
                        <div>
                          <div className="font-medium">Pickup Location</div>
                          <div className="text-muted-foreground">{donation.pickupAddress}</div>
                          <div className="text-muted-foreground">{donation.city}</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-muted-foreground" />
                        <div>
                          <div className="font-medium">Available Until</div>
                          <div className="text-muted-foreground">
                            {new Date(donation.availableUntil).toLocaleDateString()}
                          </div>
                          <div className="text-muted-foreground">
                            {new Date(donation.availableUntil).toLocaleTimeString([], { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-muted-foreground" />
                        <div>
                          <div className="font-medium">Contact</div>
                          <div className="text-muted-foreground" data-testid={`text-phone-${donation.id}`}>
                            {donation.contactPhone}
                          </div>
                        </div>
                      </div>
                    </div>

                    {isNgo && (
                      <div className="pt-2">
                        <Button
                          className="w-full sm:w-auto"
                          onClick={() => handleCollect(donation.id)}
                          disabled={collectMutation.isPending}
                          data-testid={`button-collect-${donation.id}`}
                        >
                          {collectMutation.isPending ? "Processing..." : "Mark for Collection"}
                        </Button>
                      </div>
                    )}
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
                  Check back later for new food donations.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="map">
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card className="overflow-hidden">
                <div 
                  ref={mapContainerRef} 
                  className="h-[600px] w-full"
                  data-testid="map-container"
                />
              </Card>
            </div>

            <div className="space-y-4">
              {selectedDonation ? (
                <Card data-testid="card-selected-donation">
                  <CardHeader>
                    <CardTitle>{selectedDonation.foodType}</CardTitle>
                    <CardDescription>Donation Details</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Quantity:</span> {selectedDonation.quantity}
                      </div>
                      {selectedDonation.description && (
                        <div>
                          <span className="font-medium">Description:</span> {selectedDonation.description}
                        </div>
                      )}
                      <div>
                        <span className="font-medium">Location:</span>
                        <div className="text-muted-foreground mt-1">
                          {selectedDonation.pickupAddress}
                        </div>
                        <div className="text-muted-foreground">{selectedDonation.city}</div>
                      </div>
                      <div>
                        <span className="font-medium">Available Until:</span>
                        <div className="text-muted-foreground">
                          {new Date(selectedDonation.availableUntil).toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Contact:</span> {selectedDonation.contactPhone}
                      </div>
                    </div>

                    {isNgo && (
                      <Button
                        className="w-full"
                        onClick={() => handleCollect(selectedDonation.id)}
                        disabled={collectMutation.isPending}
                        data-testid="button-collect-selected"
                      >
                        {collectMutation.isPending ? "Processing..." : "Mark for Collection"}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="p-6 text-center">
                    <MapPin className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Click on a marker to view donation details
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
