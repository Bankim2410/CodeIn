import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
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
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    console.log("Response status:", res.status); // Log the response status

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Login failed");
    }

    // ✅ Save token and user info in localStorage
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    // ✅ Redirect to dashboard
    window.location.href = "/dashboard";

  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#c7e9f0] via-[#f0d9ff] to-[#ffe4e1] px-4">
      <form onSubmit={handleSubmit}>
        <Card className="w-full max-w-sm sm:max-w-md backdrop-blur-lg bg-white/30 border border-white/20 shadow-[0_10px_30px_rgba(0,0,0,0.2)] rounded-3xl transform transition-all duration-500 hover:scale-[1.02]">
          <CardHeader className="flex flex-col items-center space-y-3 py-8">
            <LockKeyhole className="h-10 w-10 text-violet-600 drop-shadow-md" />
            <CardTitle className="text-3xl font-extrabold text-gray-800 drop-shadow">
              Sign In to Continue
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 px-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="mt-1 bg-white/60 border-none shadow-inner focus:ring-2 focus:ring-violet-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="mt-1 bg-white/60 border-none shadow-inner focus:ring-2 focus:ring-violet-500"
              />
            </div>
            {error && (
              <p className="text-sm text-red-600 mt-1 text-center">{error}</p>
            )}
          </CardContent>
          <CardFooter className="flex flex-col items-center space-y-3 pb-8 px-6">
            <Button
              type="submit"
              className="w-full bg-violet-600 hover:bg-violet-700 text-white shadow-md"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
            <p className="text-sm text-gray-600">
              Don’t have an account?{" "}
              <a href="/signup" className="text-violet-700 font-medium hover:underline">
                Sign up
              </a>
            </p>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
