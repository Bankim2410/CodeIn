import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <ScrollArea className="min-h-screen w-full bg-gradient-to-br from-black via-zinc-900 to-neutral-900 text-white px-4 md:px-12 py-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">

        {/* Left Content */}
        <div className="flex-1 space-y-8 max-w-xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Organize. Monetize. Revolutionize.
          </h1>

          <p className="text-white/80 text-lg italic">
            "The future belongs to those who prepare for it today." – Malcolm X
          </p>

          <div className="bg-white/10 border border-white/20 rounded-xl p-6 backdrop-blur-md shadow-lg space-y-4">
            <h2 className="text-2xl font-bold text-violet-300">For Organizers</h2>
            <p className="text-white/80">
              With our platform, organizing coding contests has never been easier. 
              Reach thousands of participants, track performance, and establish your 
              organization’s brand in the competitive world of tech.
            </p>
            <p className="text-white/70">
              Unlock features like leaderboard analytics, branded contests, participant filtering, 
              and direct communication — all with a premium subscription.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Button
              className="bg-gradient-to-r from-violet-700 to-pink-600 hover:from-pink-600 hover:to-violet-700 text-white px-8 py-4 text-lg rounded-full shadow-md transition hover:scale-105"
              onClick={() => navigate("/subscribe")}
            >
              💼 Get Subscription
            </Button>
            <Button
              variant="outline"
              className="border-white text-white px-8 py-4 text-lg rounded-full hover:bg-white/10 transition hover:scale-105"
              onClick={() => navigate("/signup")}
            >
              🚀 Join Now
            </Button>
          </div>

          <p className="text-sm text-white/60 pt-6">
            “Opportunities don't happen. You create them.” – Chris Grosser
          </p>
        </div>

        {/* Right Image */}
        <div className="flex-1">
          <img
            src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1050&q=80"
            alt="Business Strategy"
            className="w-full max-h-[600px] object-cover rounded-2xl shadow-2xl"
          />
        </div>
      </div>
    </ScrollArea>
  );
}
