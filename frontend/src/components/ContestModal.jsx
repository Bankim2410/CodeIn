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
        console.log("Contests fetched:", res.data); // ✅ correct
      })
      .catch((err) => console.error("Failed to fetch contests:", err));
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-xl" aria-describedby="dialog-description">
        <DialogHeader>
          <DialogTitle>Select a Contest</DialogTitle>
          <DialogDescription id="dialog-description">
            Choose a contest from the list below.
          </DialogDescription>
        </DialogHeader>

        {contests.length === 0 ? (
          <p>No contests found.</p>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto p-2">
            {contests.map((contest) => (
              <Button
                key={contest._id}
                variant="outline"
                className="w-full justify-start text-left border bg-muted hover:bg-muted/80"
                onClick={() => onSelect(contest._id)}
              >
                {contest.title || "Unnamed Contest"}
                {contest.description && (
                  <span className="text-sm text-muted-foreground">
                    {" - " + contest.description}
                  </span>
                )}
                <span className="text-xs text-muted-foreground">
                  {" | " + new Date(contest.startTime).toLocaleString()} -{" "}
                  {new Date(contest.endTime).toLocaleString()}
                </span>
                {contest.organizer && (
                  <span className="text-xs text-muted-foreground ml-2">
                    {" | Organizer: " + contest.organizer.name}
                  </span>
                )}
              </Button>
            ))}
          </div>
        )}

      </DialogContent>
    </Dialog>
  );
}
