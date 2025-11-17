import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className=" bottom-2 z-50 mx-4 mb-4 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand & Description */}
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent">
              Ux<span className="text-purple-400">Verse</span>
            </h2>
            <p className="mt-4 text-gray-200 text-sm leading-relaxed">
              Building the future with innovation, design, and seamless digital
              experiences.
            </p>
            <div className="flex space-x-4 mt-6">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-purple-500/30 transition-all duration-300 group"
                >
                  <Icon className="w-5 h-5 text-gray-300 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { to: "/", label: "Home" },
                { to: "/about", label: "About Us" },
                { to: "/services", label: "Services" },
                { to: "/portfolio", label: "Portfolio" },
                { to: "/blog", label: "Blog" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-300 hover:text-purple-300 transition-colors duration-200 flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-3">
              {[
                { to: "/careers", label: "Careers" },
                { to: "/team", label: "Our Team" },
                { to: "/privacy", label: "Privacy Policy" },
                { to: "/terms", label: "Terms of Service" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-300 hover:text-purple-300 transition-colors duration-200 flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start">
                <Mail className="w-5 h-5 text-purple-400 mr-3 mt-0.5" />
                <span>shafqatahmad676@gmail.com</span>
              </li>
              <li className="flex items-start">
                <Phone className="w-5 h-5 text-purple-400 mr-3 mt-0.5" />
                <span>+92 301 8087193</span>
              </li>
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-purple-400 mr-3 mt-0.5" />
                <span>
                  sadiqabad, punjab
                  <br />
                  pakistan
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center text-xs">
            <p className="text-gray-400">
              © {new Date().getFullYear()} UxVerse. All rights reserved.
            </p>
            <p className="text-gray-500 mt-2 md:mt-0">
              Crafted with <span className="text-purple-400">♡</span> for the
              future
            </p>
          </div>
        </div>
      </div>

      {/* Decorative Orbs – subtle glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-gradient-to-br from-purple-400/20 to-pink-400/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-gradient-to-bl from-indigo-400/20 to-purple-400/10 rounded-full blur-3xl"></div>
      </div>
    </footer>
  );
};

export default Footer;
