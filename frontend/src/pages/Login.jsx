import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { LockKeyhole } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      window.location.href = "/dashboard";
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-zinc-900 to-neutral-900 px-4 py-12 text-white">
      <form onSubmit={handleSubmit} className="w-full max-w-md">
        <Card className="bg-white/10 backdrop-blur-xl border border-white/10 text-white shadow-xl rounded-3xl p-6 space-y-4">
          <CardHeader className="flex flex-col items-center space-y-3">
            <LockKeyhole className="h-10 w-10 text-pink-500 animate-pulse" />
            <CardTitle className="text-3xl font-extrabold text-white tracking-wide drop-shadow-md">
              Sign In to Continue
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm text-white/70 mb-1">Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="bg-zinc-800 border-white/10 text-white placeholder-white/60"
              />
            </div>
            <div>
              <label className="block text-sm text-white/70 mb-1">Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="bg-zinc-800 border-white/10 text-white placeholder-white/60"
              />
            </div>
            {error && (
              <p className="text-sm text-red-400 text-center">{error}</p>
            )}
          </CardContent>

          <CardFooter className="flex flex-col items-center space-y-4">
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-pink-600 to-purple-700 hover:from-purple-700 hover:to-pink-600 text-white font-semibold rounded-xl py-3 transition hover:scale-105"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
            <p className="text-sm text-white/60">
              Don’t have an account?{" "}
              <a
                href="/signup"
                className="text-pink-400 hover:underline hover:text-pink-300 transition"
              >
                Sign up
              </a>
            </p>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
