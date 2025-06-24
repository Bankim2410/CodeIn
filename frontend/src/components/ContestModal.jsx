import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "./ui/dialog";
import { Button } from "@/components/ui/button";

export default function ContestModal({ open, onClose, onSelect }) {
  const [contests, setContests] = useState([]);

  useEffect(() => {
    if (!open) return;
    axios
      .get("http://localhost:3000/api/contests/all-contests")
      .then((res) => {
        setContests(res.data);
        console.log("Contests fetched:", res.data);
      })
      .catch((err) => console.error("Failed to fetch contests:", err));
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="max-w-xl w-full max-h-[90vh] overflow-hidden bg-gradient-to-br from-purple-800 via-indigo-900 to-purple-950 border border-white/20 text-white"
        aria-describedby="dialog-description"
      >
        <DialogHeader>
          <DialogTitle className="text-white text-2xl font-bold">
            🎯 Select a Contest
          </DialogTitle>
          <DialogDescription
            id="dialog-description"
            className="text-white/80 text-sm"
          >
            Choose a contest from the list below.
          </DialogDescription>
        </DialogHeader>

        {contests.length === 0 ? (
          <p className="text-white/70 text-sm mt-4">No contests found.</p>
        ) : (
<div className="mt-4 overflow-y-auto max-h-[55vh] pr-2 space-y-4">
  {contests.map((contest) => (
    <button
      key={contest._id}
      onClick={() => onSelect(contest._id)}
      className="w-full text-left bg-white/10 hover:bg-white/20 transition text-white rounded-xl p-4 border border-white/10 backdrop-blur-sm space-y-2"
    >
      <div className="text-lg font-bold">
        {contest.title || "Unnamed Contest"}
      </div>

      {contest.description && (
        <div className="text-sm text-white/80">
          {contest.description}
        </div>
      )}

      <div className="text-xs text-white/60">
        📅 {new Date(contest.startTime).toLocaleString()} –{" "}
        {new Date(contest.endTime).toLocaleString()}
      </div>

      {contest.organizer?.name && (
        <div className="text-xs text-white/60">
          👤 Organizer: {contest.organizer.name}
        </div>
      )}
    </button>
  ))}
</div>


        )}
      </DialogContent>
    </Dialog>
  );
}
