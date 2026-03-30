"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const NavLinks = ({ mobile = false }) => (
    <nav
      className={`${
        mobile
          ? "flex flex-col gap-6 text-lg"
          : "hidden lg:flex items-center gap-10 font-medium"
      }`}
    >
      {["Gallery", "Testimonials", "Contact"].map((item) => (
        <a
          key={item}
          href={`#${item.toLowerCase()}`}
          onClick={() => setOpen(false)}
          className={`relative group transition-colors duration-200 ${
            mobile
              ? "text-stone-800 hover:text-amber-600"
              : "hover:text-amber-500"
          }`}
        >
          {item}
          {!mobile && (
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-500 group-hover:w-full transition-all duration-300" />
          )}
        </a>
      ))}
      <a
        href="#contact"
        onClick={() => setOpen(false)}
        className={`${
          mobile
            ? "mt-2 text-center bg-amber-500 text-white py-2 px-6 rounded font-semibold"
            : "ml-2 bg-amber-500 text-white px-5 py-2 rounded text-sm font-semibold hover:bg-amber-600 transition"
        }`}
      >
        Get a Quote
      </a>
    </nav>
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-lg py-3"
            : "bg-white/10 backdrop-blur-sm py-5"
        }`}
      >
        <div className="max-w-[1440px] mx-auto flex justify-between items-center px-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-amber-500 rounded flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h1
              className={`text-xl font-extrabold tracking-tight transition-colors duration-300 ${
                scrolled ? "text-stone-900" : "text-white"
              }`}
              style={{ fontFamily: "'Georgia', serif" }}
            >
              SAN BUILDERS{" "}
              <span className="text-amber-500">& Constructions</span>
            </h1>
          </div>

          <div
            className={`transition-colors duration-300 ${scrolled ? "text-stone-700" : "text-white"}`}
          >
            <NavLinks />
          </div>

          <button
            className={`lg:hidden transition-colors duration-300 ${scrolled ? "text-stone-800" : "text-white"}`}
            onClick={() => setOpen(true)}
            aria-label="Open Menu"
          >
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setOpen(false)}
      />

      {/* Sidebar */}
      <aside
        className={`fixed top-0 right-0 h-full w-72 bg-white z-50 shadow-2xl transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-6 border-b border-stone-100">
          <h2 className="text-lg font-bold text-stone-900">Menu</h2>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close Menu"
            className="text-stone-600 hover:text-amber-500 transition"
          >
            <X size={26} />
          </button>
        </div>
        <div className="p-6">
          <NavLinks mobile />
        </div>
      </aside>
    </>
  );
}
