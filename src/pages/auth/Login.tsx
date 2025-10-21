import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { UserCircle } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { signIn, user, userRole } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && userRole) {
      const routes: Record<string, string> = {
        customer: "/customer/home",
        restaurant_owner: "/vendor/orders",
        delivery_partner: "/delivery/orders",
        admin: "/admin/dashboard",
      };
      navigate(routes[userRole] || "/");
    }
  }, [user, userRole, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signIn(email, password);
    } catch (error) {
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* 🍷 Hot romantic food-themed background */}
      <div
        className="absolute inset-0 bg-cover bg-center brightness-[0.5] blur-sm"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1920&q=80')",
        }}
      />

      {/* 🌈 Warm gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/60 via-pink-900/50 to-yellow-700/40 mix-blend-overlay" />

      {/* 🔥 Animated glow orbs */}
      <motion.div
        className="absolute top-0 left-0 w-80 h-80 bg-pink-500/40 rounded-full blur-[150px]"
        animate={{ x: [0, 70, -70, 0], y: [0, 50, -50, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-red-400/40 rounded-full blur-[160px]"
        animate={{ x: [0, -90, 90, 0], y: [0, -40, 40, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* 💎 3D Glass Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        <Card className="relative w-[380px] sm:w-[420px] rounded-3xl bg-black/30 backdrop-blur-3xl border border-red-500/30 shadow-[0_0_80px_rgba(255,50,50,0.3)] hover:shadow-[0_0_120px_rgba(255,100,100,0.5)] transition-shadow duration-500">
          {/* Reflections inside card */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute w-32 h-32 top-5 left-10 bg-white/20 rounded-full blur-xl animate-reflection" />
            <div className="absolute w-24 h-24 bottom-10 right-5 bg-white/10 rounded-full blur-2xl animate-reflection delay-500" />
          </div>

          <CardHeader className="text-center p-8 relative z-10">
            <div className="flex justify-center mb-5">
              <motion.div
                whileHover={{ rotate: 10, scale: 1.05 }}
                className="p-4 bg-gradient-to-br from-red-500 via-pink-500 to-yellow-500 rounded-2xl shadow-lg shadow-pink-500/40"
              >
                <UserCircle className="h-8 w-8 text-black" />
              </motion.div>
            </div>
            <CardTitle className="text-3xl font-extrabold bg-gradient-to-r from-pink-400 to-red-500 text-transparent bg-clip-text drop-shadow-[0_0_10px_rgba(255,150,150,0.4)]">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-gray-200 mt-2">
              Sign in to your spicy culinary adventure 🍷
            </CardDescription>
          </CardHeader>

          <CardContent className="px-8 pb-6 relative z-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="email" className="text-sm text-gray-200">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12 rounded-xl bg-white/10 border border-red-500/40 text-white placeholder-gray-300 focus:ring-2 focus:ring-pink-400 focus:border-pink-400 transition-all"
                />
              </div>

              <div className="space-y-3">
                <Label htmlFor="password" className="text-sm text-gray-200">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-12 rounded-xl bg-white/10 border border-red-500/40 text-white placeholder-gray-300 focus:ring-2 focus:ring-pink-400 focus:border-pink-400 transition-all"
                />
              </div>

              <motion.div whileHover={{ scale: 1.05 }}>
                <Button
                  type="submit"
                  className="w-full h-12 rounded-xl font-semibold text-lg bg-gradient-to-r from-pink-500 to-red-500 text-black shadow-[0_0_30px_rgba(255,100,100,0.5)] hover:shadow-[0_0_45px_rgba(255,150,150,0.8)] transition-all"
                  disabled={isLoading}
                >
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
              </motion.div>
            </form>
          </CardContent>

          <CardFooter className="flex flex-col gap-4 px-8 pb-8 text-center relative z-10">
            <p className="text-sm text-gray-300">Don’t have an account?</p>
            <div className="flex flex-col sm:flex-row gap-2">
              <Link to="/signup/customer" className="flex-1">
                <Button className="w-full bg-pink-500/10 text-pink-300 hover:bg-pink-500/20 border border-pink-300/40 rounded-lg">
                  Customer
                </Button>
              </Link>
              <Link to="/signup/restaurant" className="flex-1">
                <Button className="w-full bg-red-500/10 text-red-300 hover:bg-red-500/20 border border-red-300/40 rounded-lg">
                  Restaurant
                </Button>
              </Link>
              <Link to="/signup/delivery" className="flex-1">
                <Button className="w-full bg-yellow-500/10 text-yellow-300 hover:bg-yellow-500/20 border border-yellow-300/40 rounded-lg">
                  Delivery
                </Button>
              </Link>
            </div>
          </CardFooter>
        </Card>
      </motion.div>

      <style>
        {`
          @keyframes reflection {
            0% { transform: translateY(0) rotate(45deg); opacity: 0.2; }
            50% { transform: translateY(-20px) rotate(45deg); opacity: 0.4; }
            100% { transform: translateY(0) rotate(45deg); opacity: 0.2; }
          }
          .animate-reflection {
            animation: reflection 4s ease-in-out infinite;
          }
        `}
      </style>
    </div>
  );
};

export default Login;
