import React, { useState, useEffect } from "react";
import logo from "./assets/logo.png";
import profile from "./assets/profile.jpeg";

import {
  Phone,
  Mail,
  Globe,
  Linkedin,
  CheckCircle2,
  Copy,
  ChevronRight,
  Quote,
} from "lucide-react";

const App = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [copied, setCopied] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Brand Palette
  const colors = {
    teal: "#014E4E",
    orange: "#DD8014",
    lightYellow: "#FFCE47",
    brightYellow: "#FFD20B",
    black: "#000000",
    white: "#FFFFFF",
  };

  const contactInfo = {
    name: "Caroline Mugwe",
    title: "Managing Director",
    company: "Legacy Makers Africa",
    role: "Human Capital and Governance Systems Consultant",
    phone: "+254 722 886097",
    email: "c.mugwe@legacymakers.africa",
    website: "www.legacymakers.africa",
    linkedin: "Legacy Makers Africa ltd",
    slogan: "Transforming Culture. (Re)Structuring Systems.",
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(""), 2000);
  };

  // Custom Torch Logo Component
  const BrandLogo = ({ className }) => (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="torchGradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={colors.orange} />
          <stop offset="50%" stopColor={colors.brightYellow} />
          <stop offset="100%" stopColor={colors.lightYellow} />
        </linearGradient>
      </defs>
      <path
        d="M50 20 C50 20 65 40 65 55 C65 65 58 72 50 72 C42 72 35 65 35 55 C35 40 50 20 50 20 Z"
        fill="url(#torchGradient)"
        transform="translate(0, -10)"
      />
      <path
        d="M30 45 C30 45 20 55 25 75 C28 85 38 90 42 90 L45 85 C40 85 35 80 35 70 C35 60 42 50 42 50 L30 45 Z"
        fill="url(#torchGradient)"
      />
      <path
        d="M70 45 C70 45 80 55 75 75 C72 85 62 90 58 90 L55 85 C60 85 65 80 65 70 C65 60 58 50 58 50 L70 45 Z"
        fill="url(#torchGradient)"
      />
    </svg>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 md:p-8 font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&family=Montserrat:wght@300;400;500;600;700&display=swap');
        .font-header { font-family: 'Inter', sans-serif; }
        .font-body { font-family: 'Montserrat', sans-serif; }
      `}</style>

      {/* Main Card */}
      <div
        className={`max-w-6xl w-full bg-white shadow-2xl rounded-3xl overflow-hidden flex flex-col lg:flex-row min-h-[750px] transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        {/* LEFT PANEL: Identity */}
        <div className="w-full lg:w-[40%] relative bg-[#014E4E] text-white flex flex-col overflow-hidden">
          {/* Background Texture */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white opacity-[0.03] rounded-full -mr-40 -mt-20 blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#DD8014] opacity-[0.1] rounded-full -ml-20 -mb-20 blur-3xl pointer-events-none"></div>

          <div className="p-10 md:p-12 h-full flex flex-col z-10">
            {/* Logo */}

            <div className="flex flex-col items-start mb-12">
              <div className="relative">
                {/* Background styling removed, size increased to w-32 */}
                <img
                  src={logo}
                  alt="Legacy Makers Africa Logo"
                  className="w-32 h-auto object-contain"
                />
              </div>
            </div>

            {/* Name & Title */}
            <div className="mt-auto mb-12">
              <h1 className="font-header text-4xl md:text-5xl font-extrabold leading-tight mb-4 tracking-tight">
                {contactInfo.name}
              </h1>
              <div className="h-1 w-24 bg-gradient-to-r from-[#DD8014] to-[#FFD20B] mb-4"></div>
              <p className="font-body text-xl text-gray-200 font-light tracking-wide uppercase">
                {contactInfo.title}
              </p>
            </div>

            {/* Role */}
            <div className="font-body text-lg font-medium text-white/90 leading-snug border-l-2 border-[#DD8014] pl-6 py-2 bg-gradient-to-r from-white/5 to-transparent">
              Human Capital & <br />
              Governance Systems <br />
              <span className="text-[#FFCE47]">Consultant</span>
            </div>
          </div>

          <div className="absolute bottom-0 right-0 w-24 h-[120%] bg-black/10 transform skew-x-12 translate-x-12 pointer-events-none"></div>
        </div>

        {/* RIGHT PANEL: Content */}
        <div className="w-full lg:w-[60%] flex flex-col bg-white">
          {/* HERO IMAGE: Increased size significantly */}
          <div className="relative h-96 lg:h-[450px] overflow-hidden group">
            <img
              src={profile}
              alt="Caroline Mugwe"
              className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#014E4E]/80 via-transparent to-transparent flex items-end p-8"></div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-gray-100 px-8 bg-white sticky top-0 z-20">
            {["profile", "contact"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-5 font-header font-bold text-sm tracking-widest uppercase transition-all duration-300 border-b-4 ${
                  activeTab === tab
                    ? "text-[#014E4E] border-[#DD8014] bg-gray-50/50"
                    : "text-gray-400 border-transparent hover:text-[#014E4E]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="p-8 md:p-12 flex-grow overflow-y-auto bg-white relative">
            {/* Tab: PROFILE */}
            {activeTab === "profile" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <Quote className="text-[#DD8014] rotate-180" size={24} />
                  <h3 className="font-header text-2xl font-bold text-[#014E4E]">
                    About Me
                  </h3>
                </div>

                {/* Exact text from the original PDF/Image */}
                <p className="font-body text-gray-600 leading-relaxed text-lg text-left">
                  I bridge the gap between{" "}
                  <span className="font-bold text-[#014E4E]">
                    "improvised" success
                  </span>{" "}
                  and{" "}
                  <span className="font-bold text-[#014E4E]">
                    "governed" growth
                  </span>
                  . Specializing in institutional strengthening and human
                  governance, I partner with executive teams to build high-trust
                  cultures and streamlined systems.
                </p>
                <p className="font-body text-gray-600 leading-relaxed text-lg text-left">
                  I transform organizations into professionalized,
                  investor-ready entities by resolving structural friction and
                  professionalizing the human capital at their core.
                </p>

                <div className="mt-8 pt-6 border-t border-gray-100">
                  <p className="font-header font-black text-xl text-[#dd9714] ">
                    {contactInfo.slogan}
                  </p>
                </div>
              </div>
            )}

            {/* Tab: CONTACT */}
            {activeTab === "contact" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="font-header text-2xl font-bold text-[#014E4E] mb-2">
                  Contact
                </h3>
                <p className="font-body text-gray-500 mb-6">
                  Reach out to start the conversation.
                </p>

                <div className="space-y-4">
                  <ContactItem
                    icon={Phone}
                    label="Phone"
                    value={contactInfo.phone}
                    href={`tel:${contactInfo.phone}`}
                    onCopy={() => copyToClipboard(contactInfo.phone, "phone")}
                    copied={copied === "phone"}
                  />
                  <ContactItem
                    icon={Mail}
                    label="Email"
                    value={contactInfo.email}
                    href={`mailto:${contactInfo.email}`}
                    onCopy={() => copyToClipboard(contactInfo.email, "email")}
                    copied={copied === "email"}
                  />
                  <ContactItem
                    icon={Globe}
                    label="Website"
                    value={contactInfo.website}
                    href={`https://${contactInfo.website}`}
                    isLink
                  />
                  <ContactItem
                    icon={Linkedin}
                    label="LinkedIn"
                    value={contactInfo.linkedin}
                    href="#"
                    isLink
                  />
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-between items-center text-xs font-body text-gray-400">
            <span>
              &copy; {new Date().getFullYear()} Legacy Makers Africa Ltd
            </span>
            <div className="flex gap-2">
              <div className="w-2 h-2 rounded-full bg-[#014E4E]"></div>
              <div className="w-2 h-2 rounded-full bg-[#DD8014]"></div>
              <div className="w-2 h-2 rounded-full bg-[#FFCE47]"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper Component for Contact Items
const ContactItem = ({
  icon: Icon,
  label,
  value,
  href,
  onCopy,
  copied,
  isLink,
}) => (
  <div className="group flex items-center p-4 rounded-xl border border-gray-100 bg-white hover:border-[#FFCE47] hover:shadow-md transition-all duration-300">
    <div className="w-12 h-12 rounded-full bg-[#014E4E]/5 flex items-center justify-center text-[#014E4E] group-hover:bg-[#014E4E] group-hover:text-[#FFCE47] transition-colors">
      <Icon size={20} />
    </div>

    <div className="ml-4 flex-grow overflow-hidden">
      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">
        {label}
      </p>
      {isLink ? (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="font-header font-semibold text-gray-800 hover:text-[#DD8014] truncate block flex items-center gap-2"
        >
          {value}{" "}
          <ChevronRight
            size={14}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
          />
        </a>
      ) : (
        <a
          href={href}
          className="font-header font-semibold text-gray-800 hover:text-[#DD8014] truncate block"
        >
          {value}
        </a>
      )}
    </div>

    {!isLink && (
      <button
        onClick={onCopy}
        className="p-2 text-gray-300 hover:text-[#014E4E] transition-colors rounded-full hover:bg-gray-50"
        title="Copy"
      >
        {copied ? (
          <CheckCircle2 size={20} className="text-green-500" />
        ) : (
          <Copy size={20} />
        )}
      </button>
    )}
  </div>
);

export default App;
