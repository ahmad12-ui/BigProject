import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Container, Logoutbtn, Logo } from "../index";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const authStatus = useSelector((state) => state.auth?.status || false);
  const navigate = useNavigate();

  const navItems = [
    { name: "Home", slug: "/", active: true },
    { name: "Login", slug: "/login", active: !authStatus },
    { name: "Signup", slug: "/signup", active: !authStatus },
    { name: "All Posts", slug: "/all-posts", active: authStatus },
    { name: "Add Post", slug: "/add-post", active: authStatus },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="sticky top-4 left-4 right-4 z-50 max-w-7xl mx-auto rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl hidden sm:block">
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-gradient-to-br from-purple-400/30 to-pink-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-gradient-to-bl from-indigo-400/30 to-purple-400/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        </div>

        <Container>
          <nav className="relative flex justify-between items-center py-4">
            {/* Logo */}
            <div className="group">
              <Link to="/" className="flex items-center space-x-2">
                <Logo />
                <span className="text-xs font-light tracking-widest text-purple-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  BETA
                </span>
              </Link>
            </div>

            {/* Desktop Links */}
            <ul className="hidden md:flex items-center space-x-8">
              {navItems.map((item) =>
                item.active ? (
                  <li key={item.name}>
                    <button
                      onClick={() => navigate(item.slug)}
                      className={`relative px-3 py-1.5 font-medium tracking-wide transition-all duration-300
                        after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5
                        after:bg-gradient-to-r after:from-purple-300 after:to-pink-300 after:transition-all after:duration-300
                        hover:after:w-full hover:text-white group
                        ${isScrolled ? "text-black" : "text-white"}`}
                    >
                      {item.name}
                      <span className="absolute -bottom-1.5 left-1/2 w-1 h-1 bg-purple-300 rounded-full opacity-0 group-hover:opacity-100 transform -translate-x-1/2 transition-all duration-300"></span>
                    </button>
                  </li>
                ) : null
              )}
              {authStatus && (
                <li className="ml-4">
                  <Logoutbtn />
                </li>
              )}
            </ul>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden z-10 transition-colors ${
                isScrolled ? "text-black" : "text-white"
              }`}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </nav>
        </Container>
      </header>

      {/* Mobile Menu - Full glassmorphism, smooth slide */}
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-300 md:hidden ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/50"
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Menu Panel */}
        <div
          className={`absolute top-0 right-0 h-full w-80 max-w-full bg-white/95 backdrop-blur-2xl shadow-2xl border-l border-white/20 transform transition-transform duration-300 ease-out ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="p-8 pt-24 space-y-8">
            {navItems.map((item) =>
              item.active ? (
                <button
                  key={item.name}
                  onClick={() => {
                    navigate(item.slug);
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left text-lg font-medium text-gray-800 hover:text-purple-600 transition-colors"
                >
                  {item.name}
                </button>
              ) : null
            )}
            {authStatus && (
              <div className="pt-8 border-t border-gray-200">
                <Logoutbtn />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;
