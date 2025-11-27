import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import {
  LogIn,
  Store,
  Truck,
  DollarSign,
  TrendingUp,
  ArrowLeft,
} from "lucide-react";

export default function Login({ onBack }: { onBack?: () => void }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isSignUp) {
        if (password !== confirmPassword) {
          setError("Passwords do not match");
          return;
        }
        await signUp(email, password, businessName);
      } else {
        await signIn(email, password);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* LEFT SECTION */}
      <div
        className="hidden lg:flex w-1/2 relative bg-cover bg-center"
        style={{
          backgroundImage: "url('/merchant bg2.jpeg')",
        }}
      >
        {/* Background overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 via-green-800/60 to-transparent"></div>

        {/* Text content */}
        <div className="relative z-10 p-10 flex flex-col justify-between text-white w-full">
          {/* Back Button */}
          {onBack && (
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-white hover:text-green-200 transition-colors bg-green-800/40 px-4 py-2 rounded-lg shadow-md w-fit"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Back</span>
            </button>
          )}

          <div className="flex flex-col justify-center flex-1 mt-10 space-y-6">
            <div className="flex items-center space-x-2 mb-4">
              <Store className="h-6 w-6 text-green-300" />
              <span className="text-green-100 font-bold text-lg">
                Merchant Portal
              </span>
            </div>

            <h1 className="text-5xl font-extrabold leading-tight">
              Grow Your <br /> Farm Business
            </h1>
            <p className="text-lg text-green-100 max-w-lg">
              Join VegKart’s merchant network and connect with thousands of
              customers who love fresh produce.
            </p>

            <div className="space-y-5 mt-6">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-6 h-6 text-green-300" />
                <div>
                  <h3 className="font-semibold text-white text-lg">
                    Increase Revenue
                  </h3>
                  <p className="text-green-100 text-sm">
                    Reach 25,000+ VegKart customers
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Truck className="w-6 h-6 text-green-300" />
                <div>
                  <h3 className="font-semibold text-white text-lg">
                    Easy Logistics
                  </h3>
                  <p className="text-green-100 text-sm">
                    We handle delivery for you
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <DollarSign className="w-6 h-6 text-green-300" />
                <div>
                  <h3 className="font-semibold text-white text-lg">
                    Fair Pricing
                  </h3>
                  <p className="text-green-100 text-sm">
                    Best prices guaranteed for every merchant
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex w-full lg:w-1/2 items-center justify-center bg-white p-10">
        <div className="max-w-md w-full bg-white shadow-2xl rounded-3xl p-8 border border-gray-100">
          {/* LOGO */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
              <Store className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mt-4">
              {isSignUp ? "Create Account" : "Welcome Back"}
            </h2>
            <p className="text-gray-600 text-sm mt-1">
              {isSignUp
                ? "Register to start selling on VegKart"
                : "Sign in to manage your business"}
            </p>
          </div>

          {/* LOGIN/SIGNUP SWITCH */}
          <div className="flex w-full mb-6 bg-gray-100 rounded-xl overflow-hidden">
            <button
              onClick={() => setIsSignUp(false)}
              className={`w-1/2 py-3 text-sm font-semibold transition-all ${
                !isSignUp
                  ? "bg-green-500 text-white shadow-md"
                  : "text-gray-600 hover:text-green-600"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsSignUp(true)}
              className={`w-1/2 py-3 text-sm font-semibold transition-all ${
                isSignUp
                  ? "bg-green-500 text-white shadow-md"
                  : "text-gray-600 hover:text-green-600"
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* ERROR */}
          {error && (
            <div className="mb-4 p-3 w-full bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm font-medium text-center">
              {error}
            </div>
          )}

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {isSignUp && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-2">
                    Business Name
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    required
                    placeholder="e.g., Rohan’s VegKart Store"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    placeholder="Enter phone number"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-800 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="merchant@example.com"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {isSignUp && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    placeholder="Confirm password"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-2">
                    Business Address
                  </label>
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                    rows={2}
                    placeholder="Enter your business address"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                  ></textarea>
                </div>
              </>
            )}

            {!isSignUp && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-gray-700">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="w-4 h-4 text-green-500 rounded border-gray-300 focus:ring-green-400"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  className="text-green-600 hover:text-green-700 font-medium"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-3 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <LogIn className="w-5 h-5" />
              {loading
                ? "Please wait..."
                : isSignUp
                ? "Create Account"
                : "Sign In"}
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-gray-600 text-sm">
              {isSignUp
                ? "Already have an account?"
                : "Don’t have an account yet?"}
            </p>
            <button
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError("");
              }}
              className="text-green-600 font-semibold hover:text-green-700 mt-1 text-sm"
            >
              {isSignUp ? "Sign in here" : "Create one now"}
            </button>
          </div>

          <p className="text-center text-gray-500 text-xs mt-6">
            By {isSignUp ? "creating an account" : "signing in"}, you agree to
            our{" "}
            <span className="text-green-600 hover:underline cursor-pointer">
              Terms of Service
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
