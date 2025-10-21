import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { z } from "zod";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { UserCircle, ArrowLeft } from "lucide-react";

// ✅ Zod Schema
const customerSignupSchema = z
  .object({
    fullName: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    address: z.string().min(10, "Address must be at least 10 characters"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

const CustomerSignup: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    try {
      customerSignupSchema.parse(formData);

      const { error } = await signUp(formData.email, formData.password, "customer", {
        full_name: formData.fullName,
        phone: formData.phone,
        address: formData.address,
      });

      if (!error) navigate("/login");
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
        });
        setErrors(fieldErrors);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1470&q=90')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* 🔮 Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/60 to-black/40 backdrop-blur-sm" />

      {/* 🔮 Floating Lights */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-16 left-10 w-40 h-40 bg-[#ff385c]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-16 right-10 w-48 h-48 bg-[#ff7b72]/20 rounded-full blur-3xl animate-pulse delay-500" />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-[#ff9a9e]/10 rounded-full blur-2xl animate-pulse -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* 🪩 Signup Card */}
      <Card className="relative z-10 w-full max-w-xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl overflow-hidden">
        <CardHeader className="p-8 text-center">
          <div className="flex justify-center items-center gap-4 mb-6">
            <Link to="/login">
              <Button variant="outline" size="icon" className="rounded-full hover:bg-white/10 transition">
                <ArrowLeft className="w-5 h-5 text-white" />
              </Button>
            </Link>
            <div className="p-3 bg-gradient-to-r from-[#ff385c] to-[#ff7b72] rounded-2xl">
              <UserCircle className="w-8 h-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold text-white tracking-tight">Customer Signup</CardTitle>
          <CardDescription className="text-gray-300 mt-2">
            Join and order from your favorite restaurants today.
          </CardDescription>
        </CardHeader>

        <CardContent className="px-8 pb-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 🔤 Full Name */}
            <div>
              <Label htmlFor="fullName" className="text-gray-200">Full Name</Label>
              <Input
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="John Doe"
                className={`bg-white/10 border-white/20 text-white placeholder-gray-400 focus:ring-[#ff385c] ${
                  errors.fullName ? "border-red-400" : ""
                }`}
              />
              {errors.fullName && <p className="text-sm text-red-400 mt-1">{errors.fullName}</p>}
            </div>

            {/* 📧 Email */}
            <div>
              <Label htmlFor="email" className="text-gray-200">Email Address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="you@example.com"
                className={`bg-white/10 border-white/20 text-white placeholder-gray-400 focus:ring-[#ff385c] ${
                  errors.email ? "border-red-400" : ""
                }`}
              />
              {errors.email && <p className="text-sm text-red-400 mt-1">{errors.email}</p>}
            </div>

            {/* 📱 Phone */}
            <div>
              <Label htmlFor="phone" className="text-gray-200">Mobile Number</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="9876543210"
                className={`bg-white/10 border-white/20 text-white placeholder-gray-400 focus:ring-[#ff385c] ${
                  errors.phone ? "border-red-400" : ""
                }`}
              />
              {errors.phone && <p className="text-sm text-red-400 mt-1">{errors.phone}</p>}
            </div>

            {/* 🏠 Address */}
            <div>
              <Label htmlFor="address" className="text-gray-200">Delivery Address</Label>
              <Textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                rows={3}
                placeholder="Enter your delivery address"
                className={`bg-white/10 border-white/20 text-white placeholder-gray-400 resize-none focus:ring-[#ff385c] ${
                  errors.address ? "border-red-400" : ""
                }`}
              />
              {errors.address && <p className="text-sm text-red-400 mt-1">{errors.address}</p>}
            </div>

            {/* 🔑 Passwords */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="password" className="text-gray-200">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="********"
                  className={`bg-white/10 border-white/20 text-white placeholder-gray-400 focus:ring-[#ff385c] ${
                    errors.password ? "border-red-400" : ""
                  }`}
                />
                {errors.password && <p className="text-sm text-red-400 mt-1">{errors.password}</p>}
              </div>

              <div>
                <Label htmlFor="confirmPassword" className="text-gray-200">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="********"
                  className={`bg-white/10 border-white/20 text-white placeholder-gray-400 focus:ring-[#ff385c] ${
                    errors.confirmPassword ? "border-red-400" : ""
                  }`}
                />
                {errors.confirmPassword && <p className="text-sm text-red-400 mt-1">{errors.confirmPassword}</p>}
              </div>
            </div>

            {/* 🔘 Submit */}
            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-[#ff385c] to-[#ff7b72] text-white font-semibold rounded-xl hover:shadow-lg hover:scale-[1.02] transition-transform"
              disabled={isLoading}
            >
              {isLoading ? "Creating Account..." : "Create Account"}
            </Button>
          </form>

          <p className="text-center text-gray-300 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-[#ff7b72] font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default CustomerSignup;
