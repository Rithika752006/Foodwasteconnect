import { Home, Package, History, Users, HelpCircle, LogOut } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function AppSidebar() {
  const [location] = useLocation();
  const { user } = useAuth();
  
  const isDonor = user?.userType === "donor";
  
  const donorItems = [
    { title: "Dashboard", url: "/", icon: Home, testId: "nav-dashboard" },
    { title: "Donate Food", url: "/donate", icon: Package, testId: "nav-donate" },
    { title: "My Donations", url: "/history", icon: History, testId: "nav-history" },
    { title: "Find NGOs", url: "/ngos", icon: Users, testId: "nav-ngos" },
    { title: "Help", url: "/help", icon: HelpCircle, testId: "nav-help" },
  ];
  
  const ngoItems = [
    { title: "Dashboard", url: "/", icon: Home, testId: "nav-dashboard" },
    { title: "Available Food", url: "/ngos", icon: Package, testId: "nav-available" },
    { title: "Collection History", url: "/history", icon: History, testId: "nav-history" },
    { title: "Help", url: "/help", icon: HelpCircle, testId: "nav-help" },
  ];
  
  const items = isDonor ? donorItems : ngoItems;

  return (
    <Sidebar>
      <SidebarHeader className="p-4 border-b">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
            <Package className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="font-bold text-lg">FoodBridge</h2>
            <p className="text-xs text-muted-foreground">
              {isDonor ? "Donor Portal" : "NGO Portal"}
            </p>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={location === item.url}
                    data-testid={item.testId}
                  >
                    <a href={item.url}>
                      <item.icon className="w-5 h-5" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter className="p-4 border-t">
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src={user?.profileImageUrl || undefined} style={{ objectFit: 'cover' }} />
            <AvatarFallback>{user?.firstName?.[0]}{user?.lastName?.[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate" data-testid="user-name">
              {user?.firstName} {user?.lastName}
            </p>
            <p className="text-xs text-muted-foreground truncate" data-testid="user-email">
              {user?.email}
            </p>
          </div>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full"
          onClick={() => window.location.href = "/api/logout"}
          data-testid="button-logout"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
