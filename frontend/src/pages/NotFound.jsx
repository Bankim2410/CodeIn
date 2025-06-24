import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black via-zinc-900 to-neutral-900 text-white px-4 text-center space-y-6">
      
      {/* Image */}
      <img
        src="https://cdn.dribbble.com/users/285475/screenshots/2083086/media/4f2fd6fdc661e6e7f8fa4b7a5de59a62.gif"
        alt="404 Not Found"
        className="w-full max-w-md object-contain rounded-xl shadow-2xl border border-white/10"
      />

      {/* Text */}
      <h1 className="text-5xl font-extrabold text-white">404</h1>
      <p className="text-xl text-white/80 font-semibold">
        You’ve wandered into the void. This page doesn’t exist.
      </p>

      {/* Action */}
      <Button
        onClick={() => navigate("/")}
        className="bg-gradient-to-r from-pink-600 to-violet-700 hover:from-violet-700 hover:to-pink-600 px-6 py-3 text-lg rounded-full transition hover:scale-105"
      >
        🔙 Go Back Home
      </Button>
    </div>
  );
}
