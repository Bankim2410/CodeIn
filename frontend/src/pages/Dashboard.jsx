import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Flame } from "lucide-react";
import ParticipantDashboard from "./ParticipantDashboard.jsx";
import OrganizerDashboard from "./OrganizerDashboard.jsx";
import VendorDashboard from "./VendorDashboard.jsx";
import ParticipantOrgDashboard from "./ParticipantOrgDashboard.jsx";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      try {
        const payloadBase64 = token.split(".")[1];
        const decodedPayload = JSON.parse(atob(payloadBase64));
        setUser(decodedPayload);
      } catch (err) {
        console.error("Failed to decode token", err);
      }
    }

    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-white text-xl font-semibold">
        Loading dashboard...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen text-white text-xl font-semibold">
        Please log in to access the dashboard.
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-black via-zinc-900 to-gray-800 text-white px-6 py-10">
      <ScrollArea className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <Flame className="w-8 h-8 text-pink-500 animate-pulse" />
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Welcome, <span className="text-pink-500">{user.username}</span>
            </h1>
          </div>
          <Badge variant="secondary" className="bg-white/10 border border-white/20 text-white px-3 py-1 rounded-md">
            {user.role.replace("_", " ").toUpperCase()}
          </Badge>
        </div>

        <Tabs defaultValue={user.role} className="space-y-6">
          <TabsContent value="vendor">
            {user.role === "vendor" ? <VendorDashboard /> : <p>You do not have access.</p>}
          </TabsContent>

          <TabsContent value="organizer">
            {user.role === "organizer" ? <OrganizerDashboard /> : <p>You do not have access.</p>}
          </TabsContent>

          <TabsContent value="participant_organization">
            {user.role === "participant_organization" ? <ParticipantOrgDashboard /> : <p>You do not have access.</p>}
          </TabsContent>

          <TabsContent value="participant">
            {user.role === "participant" ? <ParticipantDashboard /> : <p>You do not have access.</p>}
          </TabsContent>
        </Tabs>
      </ScrollArea>
    </div>
  );
}
