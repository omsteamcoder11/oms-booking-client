import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2, CheckCircle2, LogOut, Lock, MailCheck, ChevronDown } from "lucide-react";
import logo from "../assets/logo_transparent.png";

// ✅ Country list with flags and dial codes
// ✅ All world countries with flags and dial codes
const COUNTRIES = [
  { code: "IN", name: "India", dial: "+91", flag: "🇮🇳" },
  { code: "US", name: "United States", dial: "+1", flag: "🇺🇸" },
  { code: "GB", name: "United Kingdom", dial: "+44", flag: "🇬🇧" },
  { code: "AU", name: "Australia", dial: "+61", flag: "🇦🇺" },
  { code: "CA", name: "Canada", dial: "+1", flag: "🇨🇦" },
  { code: "AE", name: "UAE", dial: "+971", flag: "🇦🇪" },
  { code: "SG", name: "Singapore", dial: "+65", flag: "🇸🇬" },
  { code: "MY", name: "Malaysia", dial: "+60", flag: "🇲🇾" },
  { code: "PK", name: "Pakistan", dial: "+92", flag: "🇵🇰" },
  { code: "BD", name: "Bangladesh", dial: "+880", flag: "🇧🇩" },
  { code: "LK", name: "Sri Lanka", dial: "+94", flag: "🇱🇰" },
  { code: "NP", name: "Nepal", dial: "+977", flag: "🇳🇵" },
  { code: "AF", name: "Afghanistan", dial: "+93", flag: "🇦🇫" },
  { code: "AL", name: "Albania", dial: "+355", flag: "🇦🇱" },
  { code: "DZ", name: "Algeria", dial: "+213", flag: "🇩🇿" },
  { code: "AO", name: "Angola", dial: "+244", flag: "🇦🇴" },
  { code: "AR", name: "Argentina", dial: "+54", flag: "🇦🇷" },
  { code: "AM", name: "Armenia", dial: "+374", flag: "🇦🇲" },
  { code: "AT", name: "Austria", dial: "+43", flag: "🇦🇹" },
  { code: "AZ", name: "Azerbaijan", dial: "+994", flag: "🇦🇿" },
  { code: "BH", name: "Bahrain", dial: "+973", flag: "🇧🇭" },
  { code: "BY", name: "Belarus", dial: "+375", flag: "🇧🇾" },
  { code: "BE", name: "Belgium", dial: "+32", flag: "🇧🇪" },
  { code: "BZ", name: "Belize", dial: "+501", flag: "🇧🇿" },
  { code: "BJ", name: "Benin", dial: "+229", flag: "🇧🇯" },
  { code: "BT", name: "Bhutan", dial: "+975", flag: "🇧🇹" },
  { code: "BO", name: "Bolivia", dial: "+591", flag: "🇧🇴" },
  { code: "BA", name: "Bosnia and Herzegovina", dial: "+387", flag: "🇧🇦" },
  { code: "BW", name: "Botswana", dial: "+267", flag: "🇧🇼" },
  { code: "BR", name: "Brazil", dial: "+55", flag: "🇧🇷" },
  { code: "BN", name: "Brunei", dial: "+673", flag: "🇧🇳" },
  { code: "BG", name: "Bulgaria", dial: "+359", flag: "🇧🇬" },
  { code: "BF", name: "Burkina Faso", dial: "+226", flag: "🇧🇫" },
  { code: "BI", name: "Burundi", dial: "+257", flag: "🇧🇮" },
  { code: "KH", name: "Cambodia", dial: "+855", flag: "🇰🇭" },
  { code: "CM", name: "Cameroon", dial: "+237", flag: "🇨🇲" },
  { code: "TD", name: "Chad", dial: "+235", flag: "🇹🇩" },
  { code: "CL", name: "Chile", dial: "+56", flag: "🇨🇱" },
  { code: "CN", name: "China", dial: "+86", flag: "🇨🇳" },
  { code: "CO", name: "Colombia", dial: "+57", flag: "🇨🇴" },
  { code: "CG", name: "Congo", dial: "+242", flag: "🇨🇬" },
  { code: "CR", name: "Costa Rica", dial: "+506", flag: "🇨🇷" },
  { code: "HR", name: "Croatia", dial: "+385", flag: "🇭🇷" },
  { code: "CU", name: "Cuba", dial: "+53", flag: "🇨🇺" },
  { code: "CY", name: "Cyprus", dial: "+357", flag: "🇨🇾" },
  { code: "CZ", name: "Czech Republic", dial: "+420", flag: "🇨🇿" },
  { code: "DK", name: "Denmark", dial: "+45", flag: "🇩🇰" },
  { code: "DJ", name: "Djibouti", dial: "+253", flag: "🇩🇯" },
  { code: "DO", name: "Dominican Republic", dial: "+1809", flag: "🇩🇴" },
  { code: "EC", name: "Ecuador", dial: "+593", flag: "🇪🇨" },
  { code: "EG", name: "Egypt", dial: "+20", flag: "🇪🇬" },
  { code: "SV", name: "El Salvador", dial: "+503", flag: "🇸🇻" },
  { code: "ER", name: "Eritrea", dial: "+291", flag: "🇪🇷" },
  { code: "EE", name: "Estonia", dial: "+372", flag: "🇪🇪" },
  { code: "ET", name: "Ethiopia", dial: "+251", flag: "🇪🇹" },
  { code: "FJ", name: "Fiji", dial: "+679", flag: "🇫🇯" },
  { code: "FI", name: "Finland", dial: "+358", flag: "🇫🇮" },
  { code: "FR", name: "France", dial: "+33", flag: "🇫🇷" },
  { code: "GA", name: "Gabon", dial: "+241", flag: "🇬🇦" },
  { code: "GM", name: "Gambia", dial: "+220", flag: "🇬🇲" },
  { code: "GE", name: "Georgia", dial: "+995", flag: "🇬🇪" },
  { code: "DE", name: "Germany", dial: "+49", flag: "🇩🇪" },
  { code: "GH", name: "Ghana", dial: "+233", flag: "🇬🇭" },
  { code: "GR", name: "Greece", dial: "+30", flag: "🇬🇷" },
  { code: "GT", name: "Guatemala", dial: "+502", flag: "🇬🇹" },
  { code: "GN", name: "Guinea", dial: "+224", flag: "🇬🇳" },
  { code: "GY", name: "Guyana", dial: "+592", flag: "🇬🇾" },
  { code: "HT", name: "Haiti", dial: "+509", flag: "🇭🇹" },
  { code: "HN", name: "Honduras", dial: "+504", flag: "🇭🇳" },
  { code: "HU", name: "Hungary", dial: "+36", flag: "🇭🇺" },
  { code: "IS", name: "Iceland", dial: "+354", flag: "🇮🇸" },
  { code: "ID", name: "Indonesia", dial: "+62", flag: "🇮🇩" },
  { code: "IR", name: "Iran", dial: "+98", flag: "🇮🇷" },
  { code: "IQ", name: "Iraq", dial: "+964", flag: "🇮🇶" },
  { code: "IE", name: "Ireland", dial: "+353", flag: "🇮🇪" },
  { code: "IL", name: "Israel", dial: "+972", flag: "🇮🇱" },
  { code: "IT", name: "Italy", dial: "+39", flag: "🇮🇹" },
  { code: "JM", name: "Jamaica", dial: "+1876", flag: "🇯🇲" },
  { code: "JP", name: "Japan", dial: "+81", flag: "🇯🇵" },
  { code: "JO", name: "Jordan", dial: "+962", flag: "🇯🇴" },
  { code: "KZ", name: "Kazakhstan", dial: "+7", flag: "🇰🇿" },
  { code: "KE", name: "Kenya", dial: "+254", flag: "🇰🇪" },
  { code: "KW", name: "Kuwait", dial: "+965", flag: "🇰🇼" },
  { code: "KG", name: "Kyrgyzstan", dial: "+996", flag: "🇰🇬" },
  { code: "LA", name: "Laos", dial: "+856", flag: "🇱🇦" },
  { code: "LV", name: "Latvia", dial: "+371", flag: "🇱🇻" },
  { code: "LB", name: "Lebanon", dial: "+961", flag: "🇱🇧" },
  { code: "LS", name: "Lesotho", dial: "+266", flag: "🇱🇸" },
  { code: "LR", name: "Liberia", dial: "+231", flag: "🇱🇷" },
  { code: "LY", name: "Libya", dial: "+218", flag: "🇱🇾" },
  { code: "LT", name: "Lithuania", dial: "+370", flag: "🇱🇹" },
  { code: "LU", name: "Luxembourg", dial: "+352", flag: "🇱🇺" },
  { code: "MG", name: "Madagascar", dial: "+261", flag: "🇲🇬" },
  { code: "MW", name: "Malawi", dial: "+265", flag: "🇲🇼" },
  { code: "MV", name: "Maldives", dial: "+960", flag: "🇲🇻" },
  { code: "ML", name: "Mali", dial: "+223", flag: "🇲🇱" },
  { code: "MT", name: "Malta", dial: "+356", flag: "🇲🇹" },
  { code: "MR", name: "Mauritania", dial: "+222", flag: "🇲🇷" },
  { code: "MU", name: "Mauritius", dial: "+230", flag: "🇲🇺" },
  { code: "MX", name: "Mexico", dial: "+52", flag: "🇲🇽" },
  { code: "MD", name: "Moldova", dial: "+373", flag: "🇲🇩" },
  { code: "MC", name: "Monaco", dial: "+377", flag: "🇲🇨" },
  { code: "MN", name: "Mongolia", dial: "+976", flag: "🇲🇳" },
  { code: "ME", name: "Montenegro", dial: "+382", flag: "🇲🇪" },
  { code: "MA", name: "Morocco", dial: "+212", flag: "🇲🇦" },
  { code: "MZ", name: "Mozambique", dial: "+258", flag: "🇲🇿" },
  { code: "MM", name: "Myanmar", dial: "+95", flag: "🇲🇲" },
  { code: "NA", name: "Namibia", dial: "+264", flag: "🇳🇦" },
  { code: "NL", name: "Netherlands", dial: "+31", flag: "🇳🇱" },
  { code: "NZ", name: "New Zealand", dial: "+64", flag: "🇳🇿" },
  { code: "NI", name: "Nicaragua", dial: "+505", flag: "🇳🇮" },
  { code: "NE", name: "Niger", dial: "+227", flag: "🇳🇪" },
  { code: "NG", name: "Nigeria", dial: "+234", flag: "🇳🇬" },
  { code: "NO", name: "Norway", dial: "+47", flag: "🇳🇴" },
  { code: "OM", name: "Oman", dial: "+968", flag: "🇴🇲" },
  { code: "PA", name: "Panama", dial: "+507", flag: "🇵🇦" },
  { code: "PG", name: "Papua New Guinea", dial: "+675", flag: "🇵🇬" },
  { code: "PY", name: "Paraguay", dial: "+595", flag: "🇵🇾" },
  { code: "PE", name: "Peru", dial: "+51", flag: "🇵🇪" },
  { code: "PH", name: "Philippines", dial: "+63", flag: "🇵🇭" },
  { code: "PL", name: "Poland", dial: "+48", flag: "🇵🇱" },
  { code: "PT", name: "Portugal", dial: "+351", flag: "🇵🇹" },
  { code: "QA", name: "Qatar", dial: "+974", flag: "🇶🇦" },
  { code: "RO", name: "Romania", dial: "+40", flag: "🇷🇴" },
  { code: "RU", name: "Russia", dial: "+7", flag: "🇷🇺" },
  { code: "RW", name: "Rwanda", dial: "+250", flag: "🇷🇼" },
  { code: "SA", name: "Saudi Arabia", dial: "+966", flag: "🇸🇦" },
  { code: "SN", name: "Senegal", dial: "+221", flag: "🇸🇳" },
  { code: "RS", name: "Serbia", dial: "+381", flag: "🇷🇸" },
  { code: "SC", name: "Seychelles", dial: "+248", flag: "🇸🇨" },
  { code: "SL", name: "Sierra Leone", dial: "+232", flag: "🇸🇱" },
  { code: "SK", name: "Slovakia", dial: "+421", flag: "🇸🇰" },
  { code: "SI", name: "Slovenia", dial: "+386", flag: "🇸🇮" },
  { code: "SO", name: "Somalia", dial: "+252", flag: "🇸🇴" },
  { code: "ZA", name: "South Africa", dial: "+27", flag: "🇿🇦" },
  { code: "SS", name: "South Sudan", dial: "+211", flag: "🇸🇸" },
  { code: "ES", name: "Spain", dial: "+34", flag: "🇪🇸" },
  { code: "SD", name: "Sudan", dial: "+249", flag: "🇸🇩" },
  { code: "SR", name: "Suriname", dial: "+597", flag: "🇸🇷" },
  { code: "SE", name: "Sweden", dial: "+46", flag: "🇸🇪" },
  { code: "CH", name: "Switzerland", dial: "+41", flag: "🇨🇭" },
  { code: "SY", name: "Syria", dial: "+963", flag: "🇸🇾" },
  { code: "TW", name: "Taiwan", dial: "+886", flag: "🇹🇼" },
  { code: "TJ", name: "Tajikistan", dial: "+992", flag: "🇹🇯" },
  { code: "TZ", name: "Tanzania", dial: "+255", flag: "🇹🇿" },
  { code: "TH", name: "Thailand", dial: "+66", flag: "🇹🇭" },
  { code: "TL", name: "Timor-Leste", dial: "+670", flag: "🇹🇱" },
  { code: "TG", name: "Togo", dial: "+228", flag: "🇹🇬" },
  { code: "TO", name: "Tonga", dial: "+676", flag: "🇹🇴" },
  { code: "TT", name: "Trinidad and Tobago", dial: "+1868", flag: "🇹🇹" },
  { code: "TN", name: "Tunisia", dial: "+216", flag: "🇹🇳" },
  { code: "TR", name: "Turkey", dial: "+90", flag: "🇹🇷" },
  { code: "TM", name: "Turkmenistan", dial: "+993", flag: "🇹🇲" },
  { code: "UG", name: "Uganda", dial: "+256", flag: "🇺🇬" },
  { code: "UA", name: "Ukraine", dial: "+380", flag: "🇺🇦" },
  { code: "UY", name: "Uruguay", dial: "+598", flag: "🇺🇾" },
  { code: "UZ", name: "Uzbekistan", dial: "+998", flag: "🇺🇿" },
  { code: "VE", name: "Venezuela", dial: "+58", flag: "🇻🇪" },
  { code: "VN", name: "Vietnam", dial: "+84", flag: "🇻🇳" },
  { code: "YE", name: "Yemen", dial: "+967", flag: "🇾🇪" },
  { code: "ZM", name: "Zambia", dial: "+260", flag: "🇿🇲" },
  { code: "ZW", name: "Zimbabwe", dial: "+263", flag: "🇿🇼" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [otp, setOtp] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [showOtpScreen, setShowOtpScreen] = useState(false);
  const [user, setUser] = useState(null);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const [isLoginView, setIsLoginView] = useState(false);
  // ✅ Country code state

  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]); // default India
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const dropdownRef = useRef(null);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

  const sessionId = useRef(
    localStorage.getItem("formSessionId") || (() => {
      const id = Date.now() + "-" + Math.random().toString(36).slice(2, 7);
      localStorage.setItem("formSessionId", id);
      return id;
    })()
  );

  const savedUserId = useRef(null);

  // ✅ Auto-detect country from IP
  useEffect(() => {
    const detectCountry = async () => {
      try {
        const res = await fetch("https://ipapi.co/json/");
        const data = await res.json();
        const found = COUNTRIES.find(c => c.code === data.country_code);
        if (found) {
          setSelectedCountry(found);
          console.log("📍 Auto-detected country:", found.name, found.dial);
        }
      } catch (err) {
        console.warn("⚠️ Could not detect country, using default (India)");
      }
    };
    detectCountry();
  }, []);

  // ✅ Close country dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCountryDropdownOpen(false);
        setCountrySearch("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ Update formData.phone whenever phone number or country changes
  useEffect(() => {
    const fullPhone = phoneNumber ? `${selectedCountry.dial}${phoneNumber}` : "";
    setFormData(prev => ({ ...prev, phone: fullPhone }));
  }, [phoneNumber, selectedCountry]);

  useEffect(() => {
    const savedUser = localStorage.getItem("loggedUser");
    if (savedUser) setUser(JSON.parse(savedUser));

    const handler = () => {
      setIsOpen(true);
      setShowOtpScreen(false);
      setBookingSuccess(false);
      setError(null);
    };
    window.addEventListener("open-booking-modal", handler);
    return () => window.removeEventListener("open-booking-modal", handler);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 10) setVisible(true);
      else if (currentY < lastScrollY.current) setVisible(true);
      else setVisible(false);
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const loadRazorpayScript = () =>
    new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const saveToDb = async (data) => {
    if (!data.name && !data.email && !data.phone) return null;
    try {
      const res = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name || null,
          email: data.email || null,
          phone: data.phone || null,
          session_id: sessionId.current,
        }),
      });
      const result = await res.json();
      if (result?.userId) savedUserId.current = result.userId;
      return result;
    } catch (err) {
      console.error("saveToDb failed:", err);
      return null;
    }
  };
const handleSwitchToLogin = async (e) => {
  if (e) e.preventDefault();
  // ✅ If no email entered, just show OTP screen with email input
  if (!formData.email) {
    setIsLoginView(true);
    setShowOtpScreen(false);
    return;
  }
  setIsProcessing(true);
  setError(null);
  try {
    const res = await fetch(`${API_URL}/api/auth/send-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: formData.email }),
    });
    if (res.ok) {
      setShowOtpScreen(true);
      setIsLoginView(false);
    } else {
      const data = await res.json();
      setError(data.error || "Could not send OTP.");
    }
  } catch {
    setError("Server connection failed.");
  } finally {
    setIsProcessing(false);
  }
};

  const handleVerifyOTP = async (e) => {
  e.preventDefault();
  setIsProcessing(true);
  setError(null);
  try {
    const res = await fetch(`${API_URL}/api/auth/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: formData.email, otp }),
    });
    const data = await res.json();
    if (res.ok && data.login) {
      localStorage.setItem("authToken", data.token);
      localStorage.setItem("loggedUser", JSON.stringify(data.user));
      setUser(data.user);
      setIsOpen(false);
      
      // ✅ This sends them to your onboarding page automatically
 window.location.href = `/onboarding?email=${encodeURIComponent(formData.email)}`;
    } else {
      setError(data.error || "Invalid OTP code.");
    }
  } catch {
    setError("Verification failed.");
  } finally {
    setIsProcessing(false);
  }
};
    // ─── Replace the options object inside handleBookNow ─────────────────────────
// Find this section in Header.jsx and replace it

const handleBookNow = async (e) => {
  e.preventDefault();
  setIsProcessing(true);
  setError(null);

  try {
    // ✅ Require email before proceeding
    if (!formData.email) {
      setError("Please enter your email address.");
      setIsProcessing(false);
      return;
    }

    const resData = await saveToDb(formData);
    const userId = resData?.userId || savedUserId.current || null;

    const loaded = await loadRazorpayScript();
    if (!loaded) throw new Error("Razorpay could not be loaded.");

    // ✅ Track if payment completed — prevents dropped from firing after success
    let paymentDone = false;

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: 299 * 100,
      currency: "INR",
      name: "ORANGE MEGA SOFTWARE",
      description: "Booking Payment",
      prefill: {
        name: formData.name,
        email: formData.email,
        contact: formData.phone,
      },

      // ✅ Called only on successful payment
      handler: async (response) => {
        paymentDone = true; // Mark as done so ondismiss doesn't fire dropped

        const payload = {
          userId,
          email: formData.email,
          paymentId: response.razorpay_payment_id,
        };

        const res = await fetch(`${API_URL}/api/auth/payment-complete`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const result = await res.json();
        console.log("✅ payment-complete response:", result);

        localStorage.removeItem("formSessionId");
        if (formData.email) localStorage.setItem("paymentEmail", formData.email);

        setBookingSuccess(true);
        setIsProcessing(false);
      },

      modal: {
        // ✅ Only fire dropped if payment was NOT completed
        ondismiss: async () => {
          if (paymentDone) return; // Don't fire dropped after success

          console.warn("⚠️ Payment modal dismissed — marking as dropped");

          try {
            await fetch(`${API_URL}/api/auth/payment-dropped`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                userId,
                email: formData.email,
                name: formData.name,
              }),
            });
            console.log("✅ Payment dropped saved for:", formData.email);
          } catch (err) {
            console.error("❌ Failed to save dropped payment:", err.message);
          }

          setIsProcessing(false);
        },
      },

      theme: { color: "#EA580C" },
    };

    new window.Razorpay(options).open();

  } catch (err) {
    console.error("❌ handleBookNow error:", err.message);
    setError(err.message);
    setIsProcessing(false);
  }
};

  const filteredCountries = COUNTRIES.filter(
    c =>
      c.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
      c.dial.includes(countrySearch) ||
      c.code.toLowerCase().includes(countrySearch.toLowerCase())
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] h-16 sm:h-20 flex items-center justify-between px-4 sm:px-8 bg-slate-950/90 backdrop-blur-xl border-b border-white/5 transition-transform duration-300 ${
          visible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="flex items-center gap-2 sm:gap-3">
          <img src={logo} alt="Logo" className="w-7 h-7 sm:w-9 sm:h-9 object-contain" />
          <div className="flex flex-col leading-tight">
            <div className="flex items-baseline gap-0">
              <span className="text-orange-500 font-black italic text-sm sm:text-lg uppercase tracking-tighter">Orange</span>
              <span className="text-white font-black italic text-sm sm:text-lg uppercase tracking-tighter">Mega</span>
              <span className="text-orange-500 font-black italic text-sm sm:text-lg uppercase tracking-tighter">Software</span>
              <span className="text-white/50 text-[8px] sm:text-[10px] font-black align-super ml-0.5">™</span>
            </div>
            <p className="text-zinc-400 text-[7px] sm:text-[9px] font-semibold tracking-widest uppercase">
              Web Design & Development
            </p>
          </div>
        </div>

        {user ? (
          <div className="flex items-center gap-2 sm:gap-4">
            <p className="hidden sm:block text-white font-black italic text-[11px] uppercase tracking-wider">
              {user.name}
            </p>
            <button
              onClick={() => { localStorage.clear(); window.location.href = "/"; }}
              className="p-2 text-white/40 hover:text-red-400"
            >
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => {
              setIsOpen(true);
              setShowOtpScreen(false);
              setBookingSuccess(false);
              setError(null);
            }}
            className="bg-orange-600 hover:bg-orange-500 text-white px-4 sm:px-7 py-2 sm:py-2.5 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-widest whitespace-nowrap"
          >
            Book Now
          </button>
        )}
      </header>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="absolute inset-0" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative z-10 bg-white border border-black/10 rounded-[2rem] w-full max-w-[360px] overflow-hidden shadow-2xl"
            >
              <div className="bg-slate-50 border-b border-black/5 p-6 flex justify-between items-center">
                <h2 className="text-slate-900 text-3xl font-black italic tracking-tighter">
                  {showOtpScreen ? "VERIFY" : "₹299"}
                </h2>
                <div className="bg-orange-500/10 px-3 py-1 rounded-lg flex items-center gap-2 border border-orange-500/20">
                  <Lock className="text-orange-600" size={14} />
                  <span className="text-orange-600 text-[9px] font-black uppercase">Secure</span>
                </div>
              </div>

              <div className="p-8 pt-6 relative bg-white">
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
                >
                  <X size={20} />
                </button>

                {bookingSuccess ? (
                  <div className="text-center py-6 space-y-4">
                    <CheckCircle2 className="text-green-500 mx-auto" size={48} />
                    <p className="text-slate-900 font-black uppercase text-sm">Payment Successful! 🎉</p>
                    <p className="text-slate-500 text-[11px]">
                      Check your email <span className="text-orange-600 font-bold">{formData.email}</span> to login.
                    </p>
                  </div>
                 ) : isLoginView ? (
  <div className="space-y-4">
    {error && (
      <p className="text-red-600 text-[9px] font-bold text-center uppercase bg-red-50 py-2 rounded-lg border border-red-100">{error}</p>
    )}
    <p className="text-slate-500 text-[11px] font-bold uppercase text-center">Enter your registered email</p>
    <input
      type="email"
      value={formData.email}
      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      className="vivid-input text-slate-900"
      placeholder="your@email.com"
    />
    <button
      onClick={async () => {
        if (!formData.email) return setError("Please enter your email.");
        setIsProcessing(true);
        setError(null);
        try {
          const res = await fetch(`${API_URL}/api/auth/send-otp`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: formData.email }),
          });
          if (res.ok) { setShowOtpScreen(true); setIsLoginView(false); }
          else { const d = await res.json(); setError(d.error || "Could not send OTP."); }
        } catch { setError("Server connection failed."); }
        finally { setIsProcessing(false); }
      }}
      className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-black uppercase text-[11px] rounded-xl"
    >
      {isProcessing ? <Loader2 className="animate-spin mx-auto" size={18} /> : "Send OTP"}
    </button>
    <button onClick={() => { setIsLoginView(false); setError(null); }}
      className="w-full text-slate-400 text-[10px] font-bold uppercase tracking-widest hover:underline">
      ← Back
    </button>
  </div>

                ) : showOtpScreen ? (
                  <form onSubmit={handleVerifyOTP} className="space-y-6 text-center">
                    <MailCheck className="text-orange-600 mx-auto" size={32} />
                    <p className="text-slate-500 text-[9px] font-bold uppercase">Enter OTP sent to {formData.email}</p>
                    <input
                      required
                      type="text"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className="vivid-input text-center text-2xl tracking-[0.4em] font-black text-slate-900"
                      placeholder="000000"
                    />
                    {error && (
                      <p className="text-red-600 text-[9px] font-bold text-center uppercase bg-red-50 py-2 rounded-lg border border-red-100">
                        {error}
                      </p>
                    )}
                    <button className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-black uppercase text-[11px] rounded-xl transition-colors">
                      {isProcessing ? <Loader2 className="animate-spin mx-auto" size={18} /> : "Verify & Login"}
                    </button>
                  </form>
                ) : (
                  <div className="space-y-4">
                    {error && (
                      <p className="text-red-600 text-[9px] font-bold text-center uppercase bg-red-50 py-2 rounded-lg border border-red-100">
                        {error}
                      </p>
                    )}
                    <form onSubmit={handleBookNow} className="space-y-4">

                      {/* Name */}
                      <input
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        onBlur={(e) => {
                          if (e.target.value) saveToDb({ name: e.target.value, email: formData.email, phone: formData.phone });
                        }}
                        className="vivid-input text-slate-900"
                        placeholder="Full Name"
                      />

                      {/* Email */}
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        onBlur={(e) => {
                          if (e.target.value) saveToDb({ name: formData.name, email: e.target.value, phone: formData.phone });
                        }}
                        className="vivid-input text-slate-900"
                        placeholder="Email Address"
                      />

                      {/* ✅ Phone with Country Code */}
                      <div className="relative" ref={dropdownRef}>
                        <div className="flex items-center bg-[#f8fafc] border-[1.5px] border-[#e2e8f0] rounded-2xl overflow-visible focus-within:border-orange-500 focus-within:shadow-[0_0_0_4px_rgba(234,88,12,0.1)]">

                          {/* Country Code Button */}
                          <button
                            type="button"
                            onClick={() => setCountryDropdownOpen(!countryDropdownOpen)}
                            className="flex items-center gap-1 px-3 py-4 border-r border-[#e2e8f0] bg-transparent cursor-pointer whitespace-nowrap hover:bg-orange-50 transition-colors rounded-l-2xl"
                          >
                            <span className="text-lg">{selectedCountry.flag}</span>
                            <span className="text-[12px] font-black text-slate-700">{selectedCountry.dial}</span>
                            <ChevronDown size={10} className="text-slate-400" />
                          </button>

                          {/* Phone Number Input */}
                          <input
                            type="tel"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value.replace(/[^0-9]/g, ""))}
                            onBlur={() => {
                              if (phoneNumber) saveToDb({ name: formData.name, email: formData.email, phone: formData.phone });
                            }}
                            placeholder="Phone Number"
                            className="flex-1 px-3 py-4 bg-transparent border-none outline-none text-[13px] font-bold text-slate-900 placeholder-[#94a3b8]"
                          />
                        </div>

                        {/* Country Dropdown */}
                        {countryDropdownOpen && (
                          <div className="absolute top-[calc(100%+6px)] left-0 w-[260px] bg-white rounded-2xl shadow-2xl z-[99999] border border-[#e2e8f0] overflow-hidden">
                            {/* Search */}
                            <div className="p-2">
                              <input
                                type="text"
                                value={countrySearch}
                                onChange={(e) => setCountrySearch(e.target.value)}
                                placeholder="Search country..."
                                autoFocus
                                className="w-full px-3 py-2 border border-[#e2e8f0] rounded-xl text-[12px] outline-none focus:border-orange-500"
                              />
                            </div>
                            {/* List */}
                            <div className="max-h-[180px] overflow-y-auto">
                              {filteredCountries.map((country) => (
                                <div
                                  key={country.code}
                                  onClick={() => {
                                    setSelectedCountry(country);
                                    setCountryDropdownOpen(false);
                                    setCountrySearch("");
                                  }}
                                  className={`flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-orange-50 transition-colors ${
                                    selectedCountry.code === country.code ? "bg-orange-50 border-l-2 border-orange-500" : ""
                                  }`}
                                >
                                  <span className="text-lg">{country.flag}</span>
                                  <span className="text-[12px] text-slate-700 flex-1">{country.name}</span>
                                  <span className="text-[11px] font-black text-slate-500">{country.dial}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-black uppercase text-[11px] rounded-xl transition-all shadow-lg shadow-orange-200"
                      >
                        {isProcessing ? <Loader2 className="animate-spin mx-auto" size={18} /> : "Finalize & Pay"}
                      </button>
                      <button
                        type="button"
                        onClick={handleSwitchToLogin}
                        className="w-full text-orange-600 text-[10px] font-black uppercase tracking-widest hover:underline pt-2"
                      >
                        Click here to login
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .vivid-input {
          width: 100%;
          padding: 1rem 1.25rem;
          background: #f8fafc;
          border: 1.5px solid #e2e8f0;
          border-radius: 1rem;
          outline: none;
          transition: all 0.3s ease;
          font-size: 13px;
          font-weight: 700;
        }
        .vivid-input::placeholder {
          color: #94a3b8;
          font-weight: 600;
        }
        .vivid-input:focus {
          border-color: #EA580C;
          background: #ffffff;
          box-shadow: 0 0 0 4px rgba(234, 88, 12, 0.1), 0 4px 12px rgba(234, 88, 12, 0.1);
        }
      `}</style>
    </>
  );
}