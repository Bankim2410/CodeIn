import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Heading, Text } from "@/components/ui/typography";

function VendorDashboard() {
  return (
    <Card className="p-6 space-y-4">
      <Heading size="lg">Vendor Dashboard</Heading>
      <Text>Manage your products and view sales stats.</Text>
      <div className="flex gap-3">
        <Button variant="default">Add New Product</Button>
        <Button variant="outline">View Sales Report</Button>
      </div>
    </Card>
  );
}

function OrganizerDashboard() {
  return (
    <Card className="p-6 space-y-4">
      <Heading size="lg">Organizer Dashboard</Heading>
      <Text>Create and manage contests or events.</Text>
      <div className="flex gap-3">
        <Button variant="default">Create Contest</Button>
        <Button variant="outline">Manage Events</Button>
      </div>
    </Card>
  );
}

function ParticipantOrgDashboard() {
  return (
    <Card className="p-6 space-y-4">
      <Heading size="lg">Participant Organization Dashboard</Heading>
      <Text>Track your participants and their progress.</Text>
      <div className="flex gap-3">
        <Button variant="default">Add Participant</Button>
        <Button variant="outline">View Reports</Button>
      </div>
    </Card>
  );
}

function ParticipantDashboard() {
  return (
    <Card className="p-6 space-y-4">
      <Heading size="lg">Participant Dashboard</Heading>
      <Text>View contests, submit solutions, and check your results.</Text>
      <div className="flex gap-3">
        <Button variant="default">View Contests</Button>
        <Button variant="outline">My Submissions</Button>
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const token = localStorage.getItem("token");
  const userData = localStorage.getItem("user");

  if (token && userData) {
    try {
      setUser(JSON.parse(userData));
    } catch (err) {
      console.error("Error parsing user data", err);
    }
  }
}, []);


  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Text size="lg">Loading dashboard...</Text>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Text size="lg">Please log in to access the dashboard.</Text>
      </div>
    );
  }

  return (
    <ScrollArea className="max-w-5xl mx-auto p-8">
      <div className="flex items-center justify-between mb-6">
        <Heading size="2xl">
          Welcome, <span className="text-primary">{user.name}</span>
        </Heading>
        <Badge variant="secondary">{user.role.replace("_", " ").toUpperCase()}</Badge>
      </div>

      <Tabs defaultValue={user.role} className="space-y-6">
        <TabsList>
          <TabsTrigger value="vendor">Vendor</TabsTrigger>
          <TabsTrigger value="organizer">Organizer</TabsTrigger>
          <TabsTrigger value="participant_organization">Participant Org</TabsTrigger>
          <TabsTrigger value="participant">Participant</TabsTrigger>
        </TabsList>

        <TabsContent value="vendor">
          {user.role === "vendor" ? <VendorDashboard /> : <Text>You do not have access.</Text>}
        </TabsContent>

        <TabsContent value="organizer">
          {user.role === "organizer" ? <OrganizerDashboard /> : <Text>You do not have access.</Text>}
        </TabsContent>

        <TabsContent value="participant_organization">
          {user.role === "participant_organization" ? <ParticipantOrgDashboard /> : <Text>You do not have access.</Text>}
        </TabsContent>

        <TabsContent value="participant">
          {user.role === "participant" ? <ParticipantDashboard /> : <Text>You do not have access.</Text>}
        </TabsContent>
      </Tabs>
    </ScrollArea>
  );
}
