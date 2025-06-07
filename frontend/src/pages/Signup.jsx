import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { MailPlus } from "lucide-react";

export default function Signup() {
  const [step, setStep] = useState(1); // 1 = form, 2 = OTP
  const [formData, setFormData] = useState({
    name: "",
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
      setServerOtp(data.otp); // For dev only — remove in prod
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
    const clonedRes = res.clone(); // 👈 allows fallback if JSON fails

    try {
      data = await res.json();
    } catch (parseErr) {
      const rawText = await clonedRes.text();
      console.error("⚠️ Could not parse JSON. Raw server response:", rawText);
      throw new Error("Server returned an invalid response");
    }

    if (!res.ok) throw new Error(data.message || "Signup failed");

    localStorage.setItem("token", data.token);
    window.location.href = "/dashboard";
  } catch (err) {
    console.error("❌ OTP verification failed:", err.message);
    setError(err.message || "Something went wrong");
  } finally {
    setLoading(false);
  }


  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-violet-200 to-blue-100 px-4">
      <form onSubmit={step === 1 ? handleSendOtp : handleVerifyOtpAndCreate}>
        <Card className="w-full max-w-md backdrop-blur-lg bg-white/30 border border-white/20 shadow-xl rounded-3xl p-6">
          <CardHeader className="text-center">
            <MailPlus className="mx-auto h-8 w-8 text-violet-600 mb-2" />
            <CardTitle className="text-2xl font-bold text-gray-800">
              {step === 1 ? "Create your account" : "Verify OTP"}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            {step === 1 ? (
              <>
                <Input placeholder="Full Name" name="name" value={formData.name} onChange={handleChange} />
                <Input placeholder="Email" name="email" value={formData.email} onChange={handleChange} />
                <Input type="password" placeholder="Password" name="password" value={formData.password} onChange={handleChange} />
                <Input type="password" placeholder="Re-enter Password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} />
                <Select onValueChange={handleRoleChange}>
                  <SelectTrigger className="bg-white/60 border border-gray-300">
                    <SelectValue placeholder="Select Role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vendor">Vendor</SelectItem>
                    <SelectItem value="organizer">Organizer</SelectItem>
                    <SelectItem value="participant_org">Participant Organization</SelectItem>
                    <SelectItem value="participant">Participant</SelectItem>
                  </SelectContent>
                </Select>
              </>
            ) : (
              <>
                <Input
                  placeholder="Enter OTP sent to your email"
                  name="otp"
                  value={formData.otp}
                  onChange={handleChange}
                />
                {/* REMOVE THIS LINE IN PRODUCTION */}
                {serverOtp && (
                  <p className="text-sm text-center text-green-700">Dev OTP: {serverOtp}</p>
                )}
              </>
            )}
            {error && <p className="text-sm text-red-600 text-center">{error}</p>}
          </CardContent>

          <CardFooter className="pt-4">
            <Button type="submit" className="w-full bg-violet-600 text-white hover:bg-violet-700" disabled={loading}>
              {loading ? "Please wait..." : step === 1 ? "Send OTP" : "Verify & Create Account"}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
