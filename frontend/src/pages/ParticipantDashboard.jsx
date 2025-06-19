import { useState } from "react";
import ContestModal from "../components/ContestModal";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ParticipantDashboard() {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate(); // ✅ use navigate

  return (
    <>
      <Card className="p-6 space-y-4">
        <h2 className="text-2xl font-bold">Participant Dashboard</h2>
        <p className="text-base text-muted-foreground">
          View contests, submit solutions, and check your results.
        </p>
        <div className="flex gap-3">
          <Button variant="default" onClick={() => setShowModal(true)}>
            View Contests
          </Button>
          <Button variant="outline">My Submissions</Button>
        </div>
      </Card>

      <ContestModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onSelect={(contestId) => {
          setShowModal(false);
          navigate(`/contests/${contestId}`); // ✅ navigate instead of rendering
        }}
      />
    </>
  );
}
