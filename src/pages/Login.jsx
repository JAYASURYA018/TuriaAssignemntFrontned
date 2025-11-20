import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Label from "../components/ui/Label";
import toast from "react-hot-toast";
import Button from "../components/ui/Button";

export default function Login() {
  const [step, setStep] = useState("login"); // login | otp | register
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("user");

  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState("");
  const nav = useNavigate();


  const onRegister = async (e) => {
    e.preventDefault();

    try {
      await api.request("/auth/register", {
        method: "POST",
        body: { name, email, password, role },
      });

      toast.success("Registration Successful! Please login.");
      setStep("login");
    } catch (err) {
      toast.error(err.message);
    }
  };


  const onLogin = async (e) => {
    e.preventDefault();

    try {
      await api.request("/auth/login", {
        method: "POST",
        body: { email, password },
      });

      toast.success("OTP sent to email!");
      setStep("otp");
    } catch (err) {
      toast.error(err.message);
    }
  };


  const onVerifyOtp = async (e) => {
    e.preventDefault();

    try {
      const res = await api.request("/auth/verify-otp", {
        method: "POST",
        body: { email, otp },
      });

      localStorage.setItem("token", res.token);
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("role", res.role);
      toast.success("Login Successful!");
      nav("/dashboard");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
<div className="min-h-screen flex flex-col items-center justify-center bg-[#f4f4f8] p-6">
  
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-3">
          <div
            className="w-12 h-12 bg-blue-600 text-white flex items-center justify-center 
          rounded-xl shadow-lg text-xl font-extrabold"
          >
            T
          </div>
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">
            Turia GST Platform
          </h1>
        </div>

        <p className="mt-4 text-gray-600 text-lg font-medium">
          India's Best GST Software — Simplifying GST Return Filing
        </p>
        <p className="text-gray-500 text-sm mt-1">
          Trusted by CA's, Tax Professionals & Companies Nationwide
        </p>
      </div>


      <Card className="w-full max-w-md shadow-xl border border-gray-200 backdrop-blur-xl bg-white/70 p-6">
 
        {step === "login" && (
          <>
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
              Sign In
            </h2>

            <form onSubmit={onLogin} className="space-y-5">
              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  value={email}
                  placeholder="Enter your email"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <Label>Password</Label>
                <Input
                  type="password"
                  value={password}
                  placeholder="Enter your password"
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <Button
                className="w-full py-3 text-lg font-semibold"
                variant="primary"
              >
                Login
              </Button>

              <button
                type="button"
                className="w-full mt-3 text-center text-blue-600 hover:underline text-sm"
                onClick={() => setStep("register")}
              >
                New user? Create an account →
              </button>
            </form>
          </>
        )}

        {step === "register" && (
          <>
        

  <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
               Create an account
            </h2>
        

            <form onSubmit={onRegister} className="space-y-5">
              <div>
                <Label>Full Name</Label>
                <Input
                  value={name}
                  placeholder="Enter your full name"
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  value={email}
                  placeholder="Enter your email"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <Label>Password</Label>
                <Input
                  type="password"
                  value={password}
                  placeholder="Create a password"
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div>
                <Label>Role</Label>
                <select
                  className="w-full border rounded px-3 py-2 text-gray-700 focus:ring-2 focus:ring-blue-500"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <Button
                className="w-full py-3 text-lg font-semibold"
                variant="primary"
              >
                Register
              </Button>

              <button
                type="button"
                className="w-full mt-3 text-center text-blue-600 hover:underline text-sm"
                onClick={() => setStep("login")}
              >
                ← Back to Login
              </button>
            </form>
          </>
        )}

       
        {step === "otp" && (
          <>
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
              Enter OTP
            </h2>

            <p className="text-center text-gray-600 mb-4">
              A 6-digit OTP has been sent to <strong>{email}</strong>.
            </p>

            <form onSubmit={onVerifyOtp} className="space-y-5">
              <Input
                maxLength={6}
                value={otp}
                placeholder="Enter OTP"
                className="tracking-widest text-center text-xl"
                onChange={(e) => setOtp(e.target.value)}
              />

              <Button
                className="w-full py-3 text-lg font-semibold"
                variant="primary"
              >
                Verify OTP
              </Button>

              <button
                type="button"
                onClick={() => setStep("login")}
                className="w-full text-center text-blue-600 hover:underline mt-3 text-sm"
              >
                ← Back to Login
              </button>
            </form>
          </>
        )}

        <p className="mt-5 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Turia Technologies — All Rights Reserved
        </p>
      </Card>
    </div>
  );
}
