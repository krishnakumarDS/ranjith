import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Store, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { z } from "zod";

// Zod schema
const restaurantSignupSchema = z
  .object({
    restaurantName: z.string().min(2),
    ownerName: z.string().min(2),
    email: z.string().email(),
    phone: z.string().min(10),
    address: z.string().min(10),
    category: z.string().min(1),
    fssaiNumber: z.string().optional(),
    gstNumber: z.string().optional(),
    password: z.string().min(6),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

const RestaurantSignup: React.FC = () => {
  const [formData, setFormData] = useState({
    restaurantName: "",
    ownerName: "",
    email: "",
    phone: "",
    address: "",
    category: "",
    fssaiNumber: "",
    gstNumber: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const { signUp } = useAuth();
  const navigate = useNavigate();

  const categories = [
    "Indian", "Chinese", "Italian", "Fast Food", "Continental",
    "Desserts", "Beverages", "South Indian", "North Indian", "Pizza", "Biryani", "Other"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
  };

  const handleSelectChange = (value: string) => {
    setFormData(prev => ({ ...prev, category: value }));
    if (errors.category) setErrors(prev => ({ ...prev, category: "" }));
  };

  const handleSave = () => {
    console.log("Form data saved:", formData);
    alert("Form data saved locally!");
  };

  const handleApply = async () => {
    setIsLoading(true);
    setErrors({});
    try {
      restaurantSignupSchema.parse(formData);
      const { error } = await signUp(
        formData.email,
        formData.password,
        "restaurant_owner",
        {
          full_name: formData.ownerName,
          phone: formData.phone,
          address: formData.address,
          restaurant_name: formData.restaurantName,
          category: formData.category,
          fssai_number: formData.fssaiNumber,
          gst_number: formData.gstNumber,
        }
      );
      if (!error) navigate("/login");
    } catch (err) {
      if (err instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        err.errors.forEach(e => {
          if (e.path[0]) fieldErrors[e.path[0] as string] = e.message;
        });
        setErrors(fieldErrors);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-500 via-red-500 to-pink-600">
      <img
        src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1600&q=80"
        alt="Restaurant"
        className="absolute inset-0 w-full h-full object-cover opacity-30 z-0"
      />

      {/* Animated Background Blobs */}
      <motion.div
        className="absolute top-16 left-10 w-64 h-64 rounded-full bg-pink-400 blur-3xl opacity-50"
        animate={{ x: [0, 50, -50, 0], y: [0, -50, 50, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-16 right-10 w-72 h-72 rounded-full bg-red-500 blur-3xl opacity-50"
        animate={{ x: [0, -60, 60, 0], y: [0, 60, -60, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
        <Card className="relative w-full max-w-md bg-white/10 backdrop-blur-3xl border border-white/20 rounded-3xl text-white shadow-[0_0_50px_rgba(255,0,100,0.3)] z-10">
          <CardHeader className="text-center p-6">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Link to="/login">
                <Button variant="ghost" size="icon" className="bg-white/10 hover:bg-white/20">
                  <ArrowLeft className="h-5 w-5 text-white" />
                </Button>
              </Link>
              <Store className="h-12 w-12 text-pink-400" />
            </div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-red-400 to-pink-500 bg-clip-text text-transparent">
              Restaurant Signup
            </CardTitle>
            <CardDescription className="text-gray-200 mt-1">
              Register your restaurant and start receiving orders 🍽️
            </CardDescription>
          </CardHeader>

          <CardContent className="px-6 pb-6 space-y-4">
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              {['restaurantName', 'ownerName', 'email', 'phone'].map(field => (
                <div key={field} className="space-y-1">
                  <Label htmlFor={field} className="text-gray-200 capitalize">
                    {field === 'ownerName' ? 'Owner Name' : field === 'restaurantName' ? 'Restaurant Name' : field}
                  </Label>
                  <Input
                    id={field}
                    name={field}
                    type={field === 'email' ? 'email' : field === 'phone' ? 'tel' : 'text'}
                    placeholder={field === 'ownerName' ? 'John Doe' : field === 'restaurantName' ? 'My Restaurant' : field}
                    value={(formData as any)[field]}
                    onChange={handleInputChange}
                    className={`bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:border-pink-400 focus:ring-pink-400 ${errors[field] ? 'border-red-400' : ''}`}
                  />
                  {errors[field] && <p className="text-xs text-red-400">{errors[field]}</p>}
                </div>
              ))}

              <div className="space-y-1">
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  name="address"
                  placeholder="Full restaurant address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className={`bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:border-pink-400 focus:ring-pink-400 ${errors.address ? 'border-red-400' : ''}`}
                  rows={3}
                />
                {errors.address && <p className="text-xs text-red-400">{errors.address}</p>}
              </div>

              <div className="space-y-1">
                <Label>Category</Label>
                <Select onValueChange={handleSelectChange} value={formData.category}>
                  <SelectTrigger className={`bg-white/10 border border-white/20 text-white ${errors.category ? 'border-red-400' : ''}`}>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat.toLowerCase()}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.category && <p className="text-xs text-red-400">{errors.category}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label>FSSAI Number</Label>
                  <Input id="fssaiNumber" name="fssaiNumber" placeholder="Optional" value={formData.fssaiNumber} onChange={handleInputChange} className="bg-white/10 border border-white/20 text-white placeholder-gray-300" />
                </div>
                <div className="space-y-1">
                  <Label>GST Number</Label>
                  <Input id="gstNumber" name="gstNumber" placeholder="Optional" value={formData.gstNumber} onChange={handleInputChange} className="bg-white/10 border border-white/20 text-white placeholder-gray-300" />
                </div>
              </div>

              {['password', 'confirmPassword'].map(field => (
                <div key={field} className="space-y-1">
                  <Label htmlFor={field}>{field === 'password' ? 'Password' : 'Confirm Password'}</Label>
                  <Input
                    id={field}
                    name={field}
                    type="password"
                    placeholder={field === 'password' ? 'Create password' : 'Confirm password'}
                    value={(formData as any)[field]}
                    onChange={handleInputChange}
                    className={`bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:border-pink-400 focus:ring-pink-400 ${errors[field] ? 'border-red-400' : ''}`}
                  />
                  {errors[field] && <p className="text-xs text-red-400">{errors[field]}</p>}
                </div>
              ))}

              {/* Buttons */}
              <div className="flex gap-4 mt-4">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                  <Button
                    type="button"
                    onClick={handleSave}
                    className="w-full h-14 font-semibold text-white rounded-xl
                               bg-gradient-to-r from-blue-400 to-blue-600
                               shadow-[0_5px_15px_rgba(0,0,0,0.3)]
                               hover:shadow-[0_8px_25px_rgba(0,0,0,0.4)]
                               active:shadow-[0_2px_10px_rgba(0,0,0,0.2)]
                               transition-all duration-300"
                  >
                    Save
                  </Button>
                </motion.div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                  <Button
                    type="button"
                    onClick={handleApply}
                    disabled={isLoading}
                    className="w-full h-14 font-semibold text-white rounded-xl
                               bg-gradient-to-r from-green-400 to-green-600
                               shadow-[0_5px_15px_rgba(0,0,0,0.3)]
                               hover:shadow-[0_8px_25px_rgba(0,0,0,0.4)]
                               active:shadow-[0_2px_10px_rgba(0,0,0,0.2)]
                               transition-all duration-300"
                  >
                    {isLoading ? "Applying..." : "Apply"}
                  </Button>
                </motion.div>
              </div>

              <div className="pt-4 text-center text-gray-300 text-sm">
                Already have an account? <Link to="/login" className="text-pink-400 font-medium hover:underline">Sign in</Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default RestaurantSignup;
