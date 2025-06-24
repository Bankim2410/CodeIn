import { useState } from "react";
import ContestModal from "../components/ContestModal";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ParticipantDashboard() {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <Card className="p-8 rounded-3xl bg-gradient-to-br from-purple-700 via-indigo-800 to-purple-900 shadow-xl border border-white/20 space-y-6 font-sans text-white animate-fade-in">
        <h2 className="text-3xl font-extrabold tracking-tight">
          🎯 Participant Dashboard
        </h2>

        <p className="text-base leading-relaxed text-white/80">
          Ready to compete? Explore contests, submit solutions, and track your progress.
        </p>

        <div className="flex flex-wrap gap-4">
          <Button
            onClick={() => setShowModal(true)}
            className="bg-white text-purple-800 hover:bg-purple-200 px-6 py-2 rounded-xl shadow-sm transition duration-200 font-semibold"
          >
            🔍 View Contests
          </Button>

          <Button
            variant="outline"
            className="border-white text-white hover:bg-white/10 px-6 py-2 rounded-xl transition duration-200 font-semibold"
          >
            📁 My Submissions
          </Button>
        </div>
      </Card>

      <ContestModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onSelect={(contestId) => {
          setShowModal(false);
          navigate(`/contests/${contestId}`);
        }}
      />
    </>
  );
}
