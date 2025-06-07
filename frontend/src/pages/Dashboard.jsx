import { Card } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Heading, Text } from '@/components/ui/typography';

user.role='vendor'; // Example user role, replace with actual user data

function VendorDashboard() {
  return (
    <Card className="p-6 space-y-4">
      <Heading size="lg">Vendor Dashboard</Heading>
      <Text>Manage your products and view sales stats.</Text>
      <Button variant="primary">Add New Product</Button>
      <Button variant="outline">View Sales Report</Button>
    </Card>
  );
}

function OrganizerDashboard() {
  return (
    <Card className="p-6 space-y-4">
      <Heading size="lg">Organizer Dashboard</Heading>
      <Text>Create and manage contests or events.</Text>
      <Button variant="primary">Create Contest</Button>
      <Button variant="outline">Manage Events</Button>
    </Card>
  );
}

function ParticipantOrgDashboard() {
  return (
    <Card className="p-6 space-y-4">
      <Heading size="lg">Participant Organization Dashboard</Heading>
      <Text>Track your participants and their progress.</Text>
      <Button variant="primary">Add Participant</Button>
      <Button variant="outline">View Reports</Button>
    </Card>
  );
}

function ParticipantDashboard() {
  return (
    <Card className="p-6 space-y-4">
      <Heading size="lg">Participant Dashboard</Heading>
      <Text>View contests, submit solutions, and check your results.</Text>
      <Button variant="primary">View Contests</Button>
      <Button variant="outline">My Submissions</Button>
    </Card>
  );
}

export default function Dashboard({ user }) {
  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Text size="lg">Please log in to access the dashboard.</Text>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-8">
      <Heading size="2xl" className="mb-8">
        Welcome, <span className="text-primary">{user.name}</span>
        <Badge className="ml-4">{user.role.replace('_', ' ').toUpperCase()}</Badge>
      </Heading>

      <Tabs defaultValue={user.role} className="space-y-6">
        <TabsList>
          <TabsTrigger value="vendor">Vendor</TabsTrigger>
          <TabsTrigger value="organizer">Organizer</TabsTrigger>
          <TabsTrigger value="participant_organization">Participant Org</TabsTrigger>
          <TabsTrigger value="participant">Participant</TabsTrigger>
        </TabsList>

        <TabsContent value="vendor">
          {user.role === 'vendor' ? <VendorDashboard /> : <Text>Access denied</Text>}
        </TabsContent>

        <TabsContent value="organizer">
          {user.role === 'organizer' ? <OrganizerDashboard /> : <Text>Access denied</Text>}
        </TabsContent>

        <TabsContent value="participant_organization">
          {user.role === 'participant_organization' ? <ParticipantOrgDashboard /> : <Text>Access denied</Text>}
        </TabsContent>

        <TabsContent value="participant">
          {user.role === 'participant' ? <ParticipantDashboard /> : <Text>Access denied</Text>}
        </TabsContent>
      </Tabs>
    </div>
  );
}
