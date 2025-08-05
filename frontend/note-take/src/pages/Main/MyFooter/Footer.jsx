import React, { useState } from "react";
import {
  Github,
  Twitter,
  Linkedin,
  Mail,
  MessageCircle,
  BookOpen,
  Zap,
  Users,
  Shield,
  HelpCircle,
  FileText,
  Settings,
  ArrowRight,
  Heart,
  Star,
} from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      // Simulate subscription
      setIsSubscribed(true);
      setEmail("");

      // Show success message (simulating react-hot-toast)
      const toast = document.createElement("div");
      toast.className =
        "fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300";
      toast.textContent = "✅ Successfully subscribed to updates!";
      document.body.appendChild(toast);

      setTimeout(() => {
        toast.style.transform = "translateX(400px)";
        setTimeout(() => document.body.removeChild(toast), 300);
      }, 3000);

      setTimeout(() => setIsSubscribed(false), 5000);
    }
  };

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com",
      label: "GitHub",
      color: "hover:text-gray-400",
    },
    {
      icon: Twitter,
      href: "https://twitter.com",
      label: "Twitter",
      color: "hover:text-blue-400",
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com",
      label: "LinkedIn",
      color: "hover:text-blue-600",
    },
    {
      icon: MessageCircle,
      href: "https://discord.com",
      label: "Discord",
      color: "hover:text-indigo-400",
    },
  ];

  const footerSections = [
    {
      title: "Product",
      links: [
        { name: "AI Summarization", href: "#features" },
        { name: "GitHub Integration", href: "#integration" },
        { name: "Smart Notes", href: "#notes" },
        { name: "Collaboration Tools", href: "#collaboration" },
        { name: "API Access", href: "#api" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Documentation", href: "#docs" },
        { name: "API Reference", href: "#api-docs" },
        { name: "Tutorials", href: "#tutorials" },
        { name: "Blog", href: "#blog" },
        { name: "Community", href: "#community" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Help Center", href: "#help" },
        { name: "Contact Us", href: "#contact" },
        { name: "Bug Reports", href: "#bugs" },
        { name: "Feature Requests", href: "#features" },
        { name: "Status Page", href: "#status" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "#about" },
        { name: "Privacy Policy", href: "#privacy" },
        { name: "Terms of Service", href: "#terms" },
        { name: "Security", href: "#security" },
        { name: "Careers", href: "#careers" },
      ],
    },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 border-t border-gray-700">
      {/* Main Footer Content */}
      <div className="max-w-full mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                <Github className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">
                  AI Note Taking
                </h3>
                <p className="text-sm text-gray-400">Powered by AI</p>
              </div>
            </div>

            <p className="text-gray-300 leading-relaxed max-w-md">
              Transform your development workflow with AI-powered note-taking.
              Seamlessly integrate with GitHub, organize your thoughts, and
              boost productivity with intelligent summarization.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className={`p-3 bg-gray-800 rounded-lg transition-all duration-300 transform hover:scale-110 hover:bg-gray-700 text-gray-400 ${social.color}`}
                    aria-label={social.label}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>

            {/* Stats */}
            <div className="flex space-x-6 pt-4">
              <div className="text-center">
                <div className="flex items-center space-x-1 text-yellow-400">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="font-bold text-white">4.9</span>
                </div>
                <p className="text-xs text-gray-400">User Rating</p>
              </div>
              <div className="text-center">
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4 text-blue-400" />
                  <span className="font-bold text-white">10K+</span>
                </div>
                <p className="text-xs text-gray-400">Active Users</p>
              </div>
              <div className="text-center">
                <div className="flex items-center space-x-1">
                  <FileText className="h-4 w-4 text-green-400" />
                  <span className="font-bold text-white">1M+</span>
                </div>
                <p className="text-xs text-gray-400">Notes Created</p>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-white transition-colors duration-300 text-sm flex items-center group"
                      >
                        <span>{link.name}</span>
                        <ArrowRight className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-1 transition-all duration-300" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter Section */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
                Stay Updated
              </h4>
              <p className="text-gray-400 text-sm mb-6">
                Get the latest features, tips, and updates delivered to your
                inbox.
              </p>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all duration-300"
                />
                <Mail className="absolute right-3 top-3 h-5 w-5 text-gray-400" />
              </div>

              <button
                onClick={handleSubscribe}
                disabled={isSubscribed}
                className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                  isSubscribed
                    ? "bg-green-600 text-white cursor-not-allowed"
                    : "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white hover:shadow-lg"
                }`}
              >
                {isSubscribed ? (
                  <span className="flex items-center justify-center">
                    <Heart className="h-4 w-4 mr-2 fill-current" />
                    Subscribed!
                  </span>
                ) : (
                  <span className="flex items-center justify-center">
                    Subscribe
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </span>
                )}
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 space-y-3">
              <div className="flex items-center space-x-2 text-xs text-gray-400">
                <Shield className="h-4 w-4 text-green-400" />
                <span>100% Secure & Private</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-gray-400">
                <Zap className="h-4 w-4 text-yellow-400" />
                <span>Real-time Updates</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-gray-400">
                <BookOpen className="h-4 w-4 text-blue-400" />
                <span>Open Source</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <span>
                © {new Date().getFullYear()} AI Note Taking. All rights
                reserved.
              </span>
              <span className="hidden md:inline">•</span>
              <span className="hidden md:inline">
                Made with ❤️ for developers
              </span>
            </div>

            <div className="flex items-center space-x-6 text-sm">
              <a
                href="#privacy"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                Privacy
              </a>
              <a
                href="#terms"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                Terms
              </a>
              <a
                href="#cookies"
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                Cookies
              </a>
              <div className="flex items-center space-x-2 text-gray-400">
                <Settings className="h-4 w-4" />
                <span>v2.1.0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
