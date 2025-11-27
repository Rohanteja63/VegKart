import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import {
  LogIn,
  UserPlus,
  Loader2,
  Leaf,
  Truck,
  ShieldCheck,
  ArrowLeft,
  ShoppingCart,
} from "lucide-react";

export default function CustomerAuth({ onBack }: { onBack?: () => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { signIn, signUp } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
    phone: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        await signIn(formData.email, formData.password);
      } else {
        await signUp(
          formData.email,
          formData.password,
          formData.fullName,
          formData.phone
        );
      }
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* LEFT SIDE - FORM SECTION */}
      <div className="w-full md:w-1/2 bg-white flex items-center justify-center p-8 md:p-12">
        <div className="w-full max-w-md border border-gray-200 shadow-2xl rounded-3xl p-8 bg-white">
          {/* Back Button */}
          {onBack && (
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-gray-700 hover:text-green-600 transition-colors bg-white px-4 py-2 rounded-lg shadow-sm hover:shadow-md mb-6"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Back</span>
            </button>
          )}

          {/* Centered Logo */}
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
              <ShoppingCart className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold text-center text-gray-900 mb-1">
            Welcome to VegKart
          </h1>
          <p className="text-gray-600 text-center mb-8">
            Farm-fresh vegetables delivered straight to your door
          </p>

          {/* Login / Signup toggle */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 rounded-xl font-semibold transition ${
                isLogin
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <LogIn className="w-5 h-5" />
                <span>Login</span>
              </div>
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 rounded-xl font-semibold transition ${
                !isLogin
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <UserPlus className="w-5 h-5" />
                <span>Sign Up</span>
              </div>
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Enter your phone number"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>
                    {isLogin ? "Logging in..." : "Creating account..."}
                  </span>
                </>
              ) : (
                <span>{isLogin ? "Login" : "Create Account"}</span>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-green-600 hover:text-green-700 font-semibold"
            >
              {isLogin ? "Sign up" : "Login"}
            </button>
          </p>
        </div>
      </div>

      {/* RIGHT SIDE - PROMOTIONAL IMAGE */}
      <div
        className="hidden md:flex w-1/2 bg-cover bg-center relative"
        style={{
          backgroundImage: "url('/customerlogin bg 2.jpeg')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/80 to-green-/60" />

        {/* Text Content */}
        <div className="relative z-10 text-white p-12 flex flex-col justify-center">
          {/* Customer Portal Text on Top */}
          <div className="mb-6">
            <span className="bg-white/25 backdrop-blur-sm px-4 py-2 rounded-xl text-white text-sm font-semibold shadow-lg border border-white/30">
              Customer Portal
            </span>
          </div>

          <h2 className="text-5xl font-bold mb-6">
            Fresh Vegetables Delivered
          </h2>
          <p className="text-lg mb-12 max-w-md">
            Direct from trusted farms to your kitchen — VegKart ensures
            freshness, nutrition, and quality with every delivery.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <Leaf className="w-7 h-7 text-green-200 mt-1" />
              <div>
                <h3 className="text-xl font-semibold">
                  Fresh & Organic Produce
                </h3>
                <p className="text-green-100 text-sm mt-1">
                  Handpicked from local farms for maximum freshness.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Truck className="w-7 h-7 text-green-200 mt-1" />
              <div>
                <h3 className="text-xl font-semibold">Fast Delivery</h3>
                <p className="text-green-100 text-sm mt-1">
                  Get your vegetables delivered within hours of ordering.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <ShieldCheck className="w-7 h-7 text-green-200 mt-1" />
              <div>
                <h3 className="text-xl font-semibold">Trusted Quality</h3>
                <p className="text-green-100 text-sm mt-1">
                  Every batch is quality checked for your family’s safety.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}