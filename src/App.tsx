import React, { Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Unauthorized from "./pages/Unauthorized";
import Login from "./pages/auth/Login";
import CustomerSignup from "./pages/auth/CustomerSignup";
import RestaurantSignup from "./pages/auth/RestaurantSignup";
import DeliverySignup from "./pages/auth/DeliverySignup";
import CustomerHome from "./pages/customer/CustomerHome";
import FoodList from "./pages/customer/FoodList";
import CustomerOrders from "./pages/customer/CustomerOrders";
import RestaurantDetails from "./pages/customer/RestaurantDetails";
import Cart from "./pages/customer/Cart";
import VendorOrders from "./pages/vendor/VendorOrders";
import VendorMenu from "./pages/vendor/VendorMenu";
import DeliveryOrders from "./pages/delivery/DeliveryOrders";
import AdminDashboard from "./pages/admin/AdminDashboard";

// 🧠 React Query Client
const queryClient = new QueryClient();

// 🌸 Page transition animation
const PageWrapper = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="min-h-screen bg-gradient-to-br from-rose-950 via-black to-purple-950 text-white"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

const AppContent = () => {
  return (
    <PageWrapper>
      <Routes>
        {/* ✅ Landing Page */}
        <Route path="/" element={<Index />} />

        {/* 🔐 Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup/customer" element={<CustomerSignup />} />
        <Route path="/signup/restaurant" element={<RestaurantSignup />} />
        <Route path="/signup/delivery" element={<DeliverySignup />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* 👨‍🍳 Customer */}
        <Route
          path="/customer/home"
          element={
            <ProtectedRoute allowedRoles={["customer"]}>
              <CustomerHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customer/food"
          element={
            <ProtectedRoute allowedRoles={["customer"]}>
              <FoodList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customer/restaurant/:id"
          element={
            <ProtectedRoute allowedRoles={["customer"]}>
              <RestaurantDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customer/orders"
          element={
            <ProtectedRoute allowedRoles={["customer"]}>
              <CustomerOrders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customer/cart"
          element={
            <ProtectedRoute allowedRoles={["customer"]}>
              <Cart />
            </ProtectedRoute>
          }
        />

        {/* 🏪 Vendor */}
        <Route
          path="/vendor/orders"
          element={
            <ProtectedRoute allowedRoles={["restaurant_owner"]}>
              <VendorOrders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vendor/menu"
          element={
            <ProtectedRoute allowedRoles={["restaurant_owner"]}>
              <VendorMenu />
            </ProtectedRoute>
          }
        />

        {/* 🚚 Delivery Partner */}
        <Route
          path="/delivery/orders"
          element={
            <ProtectedRoute allowedRoles={["delivery_partner"]}>
              <DeliveryOrders />
            </ProtectedRoute>
          }
        />

        {/* 🛠 Admin */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* ❌ 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </PageWrapper>
  );
};

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Suspense
              fallback={
                <div className="h-screen flex items-center justify-center text-rose-300 text-lg">
                  Loading a romantic experience...
                </div>
              }
            >
              <AppContent />
            </Suspense>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;
