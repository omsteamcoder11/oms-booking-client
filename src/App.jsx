// src/App.jsx
import { Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Hero from "./Components/Hero";
import Services from "./Components/Services";
import PortfolioCard from "./Components/PortfolioCard";
import Features from "./Components/Features";
// import Cards from "./Components/Systemcapabilities";
import Info from "./Components/Info";
import Aboutus from "./Components/Aboutus";
import Review from "./Components/Review";
import Footer from "./Components/Footer";
import HowWeWork from "./Components/HowWeWork";
import ProcessSection from "./Components/ProcessSection";
import TechRadar from "./Components/TechRader";

import Login from "./Components/Login.jsx";
import Verify from "./Pages/Verify.jsx";
import Terms from "./Pages/Terms";
import Privacy from "./Pages/Privacy";
import Refund from "./Pages/Refund";
// import RazorpayTest from "./Pages/RazorpayTest";
import Profile from "./Pages/Profile";
import Dashboard from "./Pages/Dashboard";
import Onboarding from "./Components/Onboarding.jsx";
import WebsiteSection from "./Components/website";
// import Firstsection from "./Components/Firstsection";
import PricingSection from './Components/PricingSection';
import useVerificationTags from './hooks/useVerificationTags'

// import AdminPanel from "./Components/AdminPanel";

function Home() {
  useVerificationTags();
  return (
    <>
      <Header />
<main className="pt-[64px] sm:pt-[80px] overflow-x-hidden w-full">
 <Hero />
        <ProcessSection />
        <PricingSection />
        
        <WebsiteSection />
        <PortfolioCard />
        <Info />
        <Review />
        <Features />
        <Services />
        {/* <Cards /> */}
        <Aboutus />
        <HowWeWork />
                <WebsiteSection />

        <TechRadar />
        {/* <RazorpayTest /> */}
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/refund" element={<Refund />} />
      <Route path="/login" element={<Login />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/verify" element={<Verify />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/onboarding" element={<Onboarding />} />
      {/* <Route path="/admin" element={<AdminPanel />} /> */}
    </Routes>
  );
}