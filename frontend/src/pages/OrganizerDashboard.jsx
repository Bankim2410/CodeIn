import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function OrganizerDashboard() {
  const [status, setStatus] = useState(null); // null for initial loading
  const [loading, setLoading] = useState(false); // loading for request access
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Decode token and get user info
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const payloadBase64 = token.split(".")[1];
        const decodedPayload = JSON.parse(atob(payloadBase64));
        setUser(decodedPayload);
      } catch (err) {
        console.error("❌ Failed to decode token", err);
      }
    }
  }, []);

  // Fetch user status from backend
  useEffect(() => {
    const checkAccess = async () => {
      if (!user?._id && !user?.id) {
        setStatus("not_requested");
        return;
      }

      try {
        const res = await fetch(
          `http://localhost:3000/api/access/organizer-status/${user._id || user.id}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        const data = await res.json();

        if (!res.ok || !data.status) {
          setStatus("not_requested");
        } else {
          setStatus(data.status);
        }
      } catch (err) {
        console.error("Access check failed", err);
        setStatus("not_requested");
      }
    };

    if (user) checkAccess();
  }, [user]);

  // Handle request access click
  const handleRequestAccess = async () => {
    setLoading(true);
    setStatus("checking"); // fake loading
    try {
      const res = await fetch("http://localhost:3000/api/access/request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const text = await res.text();

      // Try parsing
      let data = {};
      try {
        data = JSON.parse(text);
      } catch (err) {
        console.error("❌ Failed to parse JSON", err);
      }

      // Simulate delay for animation
      setTimeout(() => {
        if (res.ok) {
          setStatus("pending");
        } else {
          alert(data.message);
          setStatus("not_requested");
        }
        setLoading(false);
      }, 1500);
    } catch (err) {
      console.error("Request access failed", err);
      setStatus("not_requested");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-black via-zinc-900 to-gray-800 text-white px-4 py-10">
      <Card className="w-full max-w-7xl bg-white/10 backdrop-blur-xl border border-white/10 p-10 rounded-3xl shadow-2xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="space-y-6 text-left w-full md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold text-pink-500 drop-shadow-md">
              Empower Your Organization with CodeIn 🚀
            </h1>
            <p className="text-white/80 text-lg">
              With CodeIn, you can host contests, manage participants, and level up your events. Join the revolution of next-gen coding platforms!
            </p>

            {/* UI based on status */}
            {status === null || loading ? (
              <div className="flex items-center gap-2">
                <Loader2 className="animate-spin" />
                <p>Checking access...</p>
              </div>
            ) : status === "not_requested" ? (
              <Button
                className="bg-gradient-to-r from-violet-600 to-pink-600 hover:scale-105 transition text-white font-semibold px-6 py-3 rounded-xl"
                onClick={handleRequestAccess}
              >
                Request Access to Create Contests
              </Button>
            ) : status === "checking" ? (
              <div className="flex items-center gap-2">
                <Loader2 className="animate-spin" />
                <p>Sending request...</p>
              </div>
            ) : status === "pending" ? (
              <p className="text-yellow-400 font-medium">
                🕒 Request sent. Please wait for vendor approval...
              </p>
            ) : status === "rejected" ? (
              <div className="space-y-2">
                <p className="text-red-500 font-semibold flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Access Denied: You haven’t subscribed yet.
                </p>
                <Button
                  variant="destructive"
                  className="rounded-xl px-6 py-3 bg-gradient-to-r from-red-600 to-rose-500 text-white font-semibold shadow-lg hover:from-rose-600 hover:to-red-700 transition-transform hover:scale-105"
                  onClick={() => navigate("/subscribe")}
                >
                  🚨 Contact Support
                </Button>
              </div>
            ) : status === "approved" ? (
              <div className="text-green-400 font-medium space-y-4">
                ✅ Access granted! You can now:
                <ul className="list-disc pl-5 space-y-1 text-white/90">
                  <li>Create & manage contests</li>
                  <li>View participant analytics</li>
                  <li>Customize events and timelines</li>
                </ul>
                {/* You can add more organizer dashboard UI here */}
              </div>
            ) : null}
          </div>

          <div className="w-full md:w-1/2 flex justify-center">
            <img
              src="organizerDashboard.jpg"
              alt="Cyberpunk developer"
              className="w-full max-w-sm drop-shadow-xl rounded-2xl"
            />
          </div>
        </div>
      </Card>
    </div>
  );
}
