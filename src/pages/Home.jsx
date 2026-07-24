import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import Features from "@/components/sections/Features";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import AboutUs from "@/components/sections/AboutUs";

export default function Home() {
  return <div className="min-h-screen overflow-x-hidden bg-[#F9FAFB] text-[#09090B]"><Navbar /><main><Hero /><HowItWorks /><Features /><Pricing /><Testimonials /><AboutUs /></main><Footer /></div>;
}