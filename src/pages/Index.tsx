import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronUp } from "lucide-react";

const GOOGLE_PLAY_URL = "https://play.google.com/store";
const APP_STORE_URL = "https://www.apple.com/in/app-store/";
const VIDEO_URL =
  "https://cdn.coverr.co/videos/coverr-cooking-in-the-kitchen-6181/1080p.mp4";
const HERO_FALLBACK =
  "https://images.unsplash.com/photo-1533777324565-a040eb52fac1?q=80&w=1920&auto=format&fit=crop";

const CATEGORIES = [
  {
    label: "Biryani",
    url: "https://images.unsplash.com/photo-1626082927389-6c3ac15a2467?q=80&w=900&auto=format&fit=crop",
  },
  {
    label: "Pizza",
    url: "https://images.unsplash.com/photo-1548365328-9f547fb0953c?q=80&w=900&auto=format&fit=crop",
  },
  {
    label: "Burgers",
    url: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=900&auto=format&fit=crop",
  },
  {
    label: "Desserts",
    url: "https://images.unsplash.com/photo-1542444459-db63c1f36b32?q=80&w=900&auto=format&fit=crop",
  },
  {
    label: "Chinese",
    url: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=900&auto=format&fit=crop",
  },
  {
    label: "Ice Cream",
    url: "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?q=80&w=900&auto=format&fit=crop",
  },
];

export default function Index() {
  const navigate = useNavigate();
  const [showScrollUp, setShowScrollUp] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollUp(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollUp = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="relative w-full min-h-screen text-white bg-black overflow-y-auto">
      {/* Background video */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src={VIDEO_URL} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-20 bg-black/40 backdrop-blur-md border-b border-pink-400/30">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div
              className="h-10 w-10 grid place-items-center rounded-xl font-extrabold text-black"
              style={{
                background: "linear-gradient(135deg,#ffb6c1,#ff416c,#ff0844)",
              }}
            >
              Q
            </div>
            <span className="text-2xl font-extrabold bg-gradient-to-r from-pink-300 to-rose-500 bg-clip-text text-transparent">
              QuickDeliver
            </span>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate("/login")}
              className="px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 border border-white/20"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate("/signup/customer")}
              className="px-4 py-2 rounded-md text-black font-semibold"
              style={{
                background:
                  "linear-gradient(135deg,#ffb6c1,#ff6b81,#ff416c,#d63384)",
              }}
            >
              Sign Up
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-6xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-pink-300 via-rose-400 to-red-400 bg-clip-text text-transparent">
          Delicious Food Delivered Fast 🍴
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mb-10">
          Better food for more people. Discover new tastes delivered to your
          doorstep — fast, fresh, and premium.
        </p>

        <div className="flex gap-6 flex-wrap justify-center">
          <a href={GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer">
            <img
              className="h-12 hover:scale-105 transition-transform"
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
            />
          </a>
          <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
            <img
              className="h-12 hover:scale-105 transition-transform"
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="App Store"
            />
          </a>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-black/80 backdrop-blur-md border-t border-white/10">
        <h2 className="text-center text-3xl font-bold mb-10 text-pink-300">
          Why <span className="text-rose-500">QuickDeliver?</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto px-6">
          {["🚀 Fast Delivery", "🥗 Fresh Food", "⭐ Top Restaurants", "🔐 Secure Payments"].map(
            (text, i) => (
              <div
                key={i}
                className="bg-white/10 p-6 rounded-xl text-center hover:bg-white/20 transition border border-white/20"
              >
                {text}
              </div>
            )
          )}
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-[#0A0A0A]">
        <h2 className="text-center text-3xl font-bold mb-10 bg-gradient-to-r from-pink-200 to-rose-400 bg-clip-text text-transparent">
          Explore Popular Categories
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-7xl mx-auto px-6">
          {CATEGORIES.map((item, i) => (
            <button
              key={i}
              onClick={() => navigate(`/category/${item.label.toLowerCase()}`)}
              className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-[0_0_30px_rgba(255,99,132,0.4)] transition-all duration-300"
            >
              <img
                src={item.url}
                alt={item.label}
                className="h-44 w-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <span className="absolute bottom-3 left-3 bg-black/60 px-3 py-1 rounded-lg text-sm font-semibold">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Scroll Up Button */}
      {showScrollUp && (
        <button
          onClick={handleScrollUp}
          className="fixed bottom-8 right-8 z-50 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-rose-600 hover:to-pink-500 p-3 rounded-full text-white shadow-lg transition"
        >
          <ChevronUp className="h-6 w-6" />
        </button>
      )}
    </div>
  );
}