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
import { Select } from "@/components/ui/select";
import {
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { MailPlus } from "lucide-react";

export default function Signup() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
    otp: "",
  });
  const [serverOtp, setServerOtp] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleRoleChange = (value) => {
    setFormData((prev) => ({ ...prev, role: value }));
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to send OTP");

      setServerOtp(data.otp); // ⚠️ REMOVE in production
      setStep(2);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtpAndCreate = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/api/auth/verify-and-register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      let data;
      const clone = res.clone();
      try {
        data = await res.json();
      } catch {
        const raw = await clone.text();
        throw new Error("Server returned an invalid response:\n" + raw);
      }

      if (!res.ok) throw new Error(data.message || "Signup failed");

      localStorage.setItem("token", data.token);
      window.location.href = "/dashboard";
    } catch (err) {
      console.error(err.message);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-zinc-900 to-neutral-900 px-4 py-10 text-white">
      <form onSubmit={step === 1 ? handleSendOtp : handleVerifyOtpAndCreate}>
        <Card className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl rounded-3xl p-6 text-white">
          <CardHeader className="text-center space-y-2">
            <MailPlus className="mx-auto h-10 w-10 text-pink-500 animate-pulse" />
            <CardTitle className="text-3xl font-extrabold text-white tracking-wide drop-shadow-md">
              {step === 1 ? "Create Your Account" : "Verify OTP"}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            {step === 1 ? (
              <>
                <Input className="bg-zinc-800 border-white/10" placeholder="Full Name" name="name" value={formData.name} onChange={handleChange} />
                <Input className="bg-zinc-800 border-white/10" placeholder="Username" name="username" value={formData.username} onChange={handleChange} />
                <Input className="bg-zinc-800 border-white/10" placeholder="Email" name="email" value={formData.email} onChange={handleChange} />
                <Input type="password" className="bg-zinc-800 border-white/10" placeholder="Password" name="password" value={formData.password} onChange={handleChange} />
                <Input type="password" className="bg-zinc-800 border-white/10" placeholder="Re-enter Password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} />
                <Select onValueChange={handleRoleChange}>
                  <SelectTrigger className="bg-zinc-800 border-white/10 text-white">
                    <SelectValue placeholder="Select Role" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border border-white/10">
                    <SelectItem className="text-white" value="organizer">Organizer</SelectItem>
                    <SelectItem className="text-white" value="participant_org">Participant Org</SelectItem>
                    <SelectItem className="text-white" value="participant">Participant</SelectItem>
                  </SelectContent>
                </Select>
              </>
            ) : (
              <>
                <Input
                  className="bg-zinc-800 border-white/10"
                  placeholder="Enter OTP sent to your email"
                  name="otp"
                  value={formData.otp}
                  onChange={handleChange}
                />
                {serverOtp && (
                  <p className="text-sm text-green-400 text-center">Dev OTP: {serverOtp}</p>
                )}
              </>
            )}
            {error && <p className="text-sm text-red-400 text-center">{error}</p>}
          </CardContent>

          <CardFooter className="pt-4">
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-pink-600 to-violet-700 hover:from-violet-700 hover:to-pink-600 text-white text-base font-semibold rounded-xl py-3 transition hover:scale-105"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : step === 1
                ? "Send OTP"
                : "Verify & Register"}
            </Button>
          </CardFooter>

          {/* 👇 Already signed up link */}
          <p className="pt-4 text-center text-sm text-white/70">
            Already signed up?{" "}
            <a
              href="/login"
              className="text-pink-500 hover:underline hover:text-pink-400 transition"
            >
              Login here
            </a>
          </p>
        </Card>
      </form>
    </div>
  );
}
