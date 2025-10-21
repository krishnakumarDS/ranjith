import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Truck, ArrowLeft } from "lucide-react";
import { z } from "zod";

const deliverySignupSchema = z
  .object({
    fullName: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    address: z.string().min(10, "Address must be at least 10 characters"),
    vehicleType: z.string().min(1, "Please select a vehicle type"),
    vehicleNumber: z.string().min(4, "Vehicle number must be at least 4 characters"),
    licenseNumber: z.string().min(8, "License number must be at least 8 characters"),
    bankAccountNumber: z.string().optional(),
    ifscCode: z.string().optional(),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

const DeliverySignup = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    vehicleType: "",
    vehicleNumber: "",
    licenseNumber: "",
    bankAccountNumber: "",
    ifscCode: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const vehicleTypes = ["Bicycle", "Motorcycle", "Scooter", "Car", "Van"];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, vehicleType: value }));
    if (errors.vehicleType) setErrors((prev) => ({ ...prev, vehicleType: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});
    try {
      deliverySignupSchema.parse(formData);
      const { error } = await signUp(formData.email, formData.password, "delivery_partner", {
        full_name: formData.fullName,
        phone: formData.phone,
        address: formData.address,
        vehicle_type: formData.vehicleType,
        vehicle_number: formData.vehicleNumber,
        license_number: formData.licenseNumber,
        bank_account_number: formData.bankAccountNumber,
        ifsc_code: formData.ifscCode,
      });
      if (!error) navigate("/login");
    } catch (err) {
      if (err instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        err.errors.forEach((e) => {
          if (e.path[0]) fieldErrors[e.path[0] as string] = e.message;
        });
        setErrors(fieldErrors);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1470&q=80')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* 🌟 Animated glow orbs */}
      <motion.div
        className="absolute top-10 left-10 w-64 h-64 bg-gradient-to-r from-pink-500 to-red-500 rounded-full blur-[150px]"
        animate={{ x: [0, 50, -50, 0], y: [0, -40, 40, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-72 h-72 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full blur-[150px]"
        animate={{ x: [0, -60, 60, 0], y: [0, 50, -50, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* 💎 Glass Card */}
      <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
        <Card className="relative w-[380px] sm:w-[480px] bg-white/10 backdrop-blur-3xl border border-white/20 shadow-[0_0_60px_rgba(255,0,100,0.25)] rounded-3xl text-white overflow-hidden">
          {/* Card reflections */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute w-32 h-32 top-5 left-10 bg-white/20 rounded-full blur-xl animate-pulse" />
            <div className="absolute w-24 h-24 bottom-10 right-5 bg-white/10 rounded-full blur-2xl animate-pulse delay-500" />
          </div>

          <CardHeader className="text-center p-6 relative z-10">
            <div className="flex justify-center mb-4 gap-2">
              <Link to="/login">
                <Button variant="ghost" size="icon" className="absolute left-4 top-4 bg-white/10 hover:bg-white/20">
                  <ArrowLeft className="h-5 w-5 text-white" />
                </Button>
              </Link>
              <motion.div whileHover={{ scale: 1.1, rotate: 10 }} className="p-4 bg-gradient-to-r from-pink-500 to-red-500 rounded-2xl shadow-lg">
                <Truck className="h-8 w-8 text-white" />
              </motion.div>
            </div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-red-400 to-pink-500 bg-clip-text text-transparent">
              Delivery Partner Signup
            </CardTitle>
            <CardDescription className="text-gray-200 mt-1">
              Join our team and start delivering with ❤️
            </CardDescription>
          </CardHeader>

          <CardContent className="px-8 pb-8 space-y-4 relative z-10">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name, Email, Phone */}
              {["fullName", "email", "phone"].map((field) => (
                <div key={field} className="space-y-2">
                  <Label htmlFor={field} className="text-gray-200 capitalize">{field === "fullName" ? "Full Name" : field}</Label>
                  <Input
                    id={field}
                    name={field}
                    type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
                    placeholder={field === "fullName" ? "John Doe" : field === "email" ? "you@example.com" : "9876543210"}
                    value={(formData as any)[field]}
                    onChange={handleInputChange}
                    className={`h-12 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 ${errors[field] ? "border-red-400" : ""}`}
                  />
                  {errors[field] && <p className="text-xs text-red-400">{errors[field]}</p>}
                </div>
              ))}

              {/* Address */}
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  name="address"
                  placeholder="Enter your full address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className={`rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 ${errors.address ? "border-red-400" : ""}`}
                  rows={3}
                />
              </div>

              {/* Vehicle Type */}
              <div className="space-y-2">
                <Label>Vehicle Type</Label>
                <Select onValueChange={handleSelectChange} value={formData.vehicleType}>
                  <SelectTrigger className={`rounded-xl bg-white/10 border border-white/20 text-white ${errors.vehicleType ? "border-red-400" : ""}`}>
                    <SelectValue placeholder="Select vehicle type" />
                  </SelectTrigger>
                  <SelectContent>
                    {vehicleTypes.map((v) => (
                      <SelectItem key={v} value={v.toLowerCase()}>
                        {v}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Vehicle & License */}
              {["vehicleNumber", "licenseNumber"].map((field) => (
                <div key={field} className="space-y-2">
                  <Label htmlFor={field}>{field === "vehicleNumber" ? "Vehicle Number" : "Driving License Number"}</Label>
                  <Input
                    id={field}
                    name={field}
                    type="text"
                    placeholder={field === "vehicleNumber" ? "TN09AB1234" : "DL12345678"}
                    value={(formData as any)[field]}
                    onChange={handleInputChange}
                    className={`h-12 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 ${errors[field] ? "border-red-400" : ""}`}
                  />
                </div>
              ))}

              {/* Bank details */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Bank Account (Optional)</Label>
                  <Input
                    id="bankAccountNumber"
                    name="bankAccountNumber"
                    placeholder="Account Number"
                    value={formData.bankAccountNumber}
                    onChange={handleInputChange}
                    className="h-12 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400"
                  />
                </div>
                <div className="space-y-2">
                  <Label>IFSC Code (Optional)</Label>
                  <Input
                    id="ifscCode"
                    name="ifscCode"
                    placeholder="IFSC Code"
                    value={formData.ifscCode}
                    onChange={handleInputChange}
                    className="h-12 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400"
                  />
                </div>
              </div>

              {/* Password */}
              {["password", "confirmPassword"].map((field) => (
                <div key={field} className="space-y-2">
                  <Label htmlFor={field}>{field === "password" ? "Password" : "Confirm Password"}</Label>
                  <Input
                    id={field}
                    name={field}
                    type="password"
                    placeholder={field === "password" ? "Create password" : "Confirm password"}
                    value={(formData as any)[field]}
                    onChange={handleInputChange}
                    className={`h-12 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 ${errors[field] ? "border-red-400" : ""}`}
                  />
                </div>
              ))}

              {/* Submit Button */}
              <motion.div whileHover={{ scale: 1.03 }}>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-12 rounded-xl font-semibold bg-gradient-to-r from-pink-500 to-red-500 text-white shadow-[0_0_30px_rgba(255,100,100,0.3)] hover:shadow-[0_0_50px_rgba(255,100,100,0.5)] transition-all"
                >
                  {isLoading ? "Registering..." : "Join as Delivery Partner"}
                </Button>
              </motion.div>

              <div className="pt-6 text-center">
                <p className="text-sm text-gray-200">
                  Already have an account?{" "}
                  <Link to="/login" className="text-pink-400 font-medium hover:underline">
                    Sign in
                  </Link>
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default DeliverySignup;
