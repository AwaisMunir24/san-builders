"use client";
import { useState } from "react";

const services = [
  "Roofing",
  "Flooring",
  "Kitchens",
  "Sheds",
  "Ramps",
  "Driveways",
  "Painting",
  "Skimming",
  "Tiling",
  "Other",
];

const contactDetails = [
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        className="w-5 h-5 sm:w-6 sm:h-6"
      >
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.01 2.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z" />
      </svg>
    ),
    label: "Phone",
    value: "07482 020223",
    sub: "Mon – Sat, 8am – 6pm",
    href: "tel:07482020223",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        className="w-5 h-5 sm:w-6 sm:h-6"
      >
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    label: "Email",
    value: "sanbuildersandconstructors@gmail.com",
    sub: "We reply within 24 hours",
    href: "mailto:sanbuildersandconstructors@gmail.com",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        className="w-5 h-5 sm:w-6 sm:h-6"
      >
        <path d="M12 21s-8-7.5-8-12a8 8 0 1116 0c0 4.5-8 12-8 12z" />
        <circle cx="12" cy="9" r="3" />
      </svg>
    ),
    label: "Address",
    value: "Wolverhampton, West Midlands",
    sub: "United Kingdom",
    href: "https://maps.google.com/?q=Wolverhampton,West+Midlands,UK",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1400);
  };

  const resetForm = () => {
    setSubmitted(false);
    setForm({ name: "", email: "", phone: "", service: "", message: "" });
  };

  return (
    <section id="contact" className="relative bg-stone-900 overflow-hidden">
      {/* Decorative blobs */}
      <div className="hidden sm:block absolute top-0 right-0 w-72 md:w-[500px] h-72 md:h-[500px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
      <div className="hidden sm:block absolute bottom-0 left-0 w-60 md:w-[400px] h-60 md:h-[400px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/3" />

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14 lg:mb-16">
          <span className="inline-flex items-center gap-2 text-amber-400 text-xs sm:text-sm font-bold tracking-widest uppercase mb-3">
            <span className="w-5 sm:w-6 h-px bg-amber-400" />
            Get In Touch
            <span className="w-5 sm:w-6 h-px bg-amber-400" />
          </span>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-3 leading-tight"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Let's Build Something{" "}
            <span className="text-amber-400">Together</span>
          </h2>
          <p className="text-stone-400 text-base sm:text-lg max-w-md sm:max-w-lg mx-auto">
            Whether it's a quick quote or a full consultation — our team is
            ready to help. Fill in the form and we'll be in touch promptly.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-10 items-start">
          {/* LEFT — contact info */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {contactDetails.map((item, i) => (
              <a
                key={i}
                href={item.href}
                target={item.href.startsWith("https") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-start gap-4 bg-white/5 hover:bg-amber-500/10 border border-white/10 hover:border-amber-500/40 rounded-2xl p-4 sm:p-5 transition-all duration-300 min-w-0"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-amber-500/20 text-amber-400 group-hover:bg-amber-500 group-hover:text-white flex items-center justify-center flex-shrink-0 transition-all duration-300">
                  {item.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-stone-400 text-xs font-bold uppercase tracking-widest mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-white font-bold text-sm sm:text-base break-all leading-snug">
                    {item.value}
                  </p>
                  <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
                    {item.sub}
                  </p>
                </div>
              </a>
            ))}

            {/* Opening hours */}
            <div className="sm:col-span-2 lg:col-span-1 bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 sm:p-5 lg:p-6">
              <h4 className="text-amber-400 font-bold uppercase tracking-widest text-xs mb-3">
                Opening Hours
              </h4>
              {[
                ["Monday – Friday", "8:00am – 6:00pm"],
                ["Saturday", "9:00am – 4:00pm"],
                ["Sunday", "Emergency calls only"],
              ].map(([day, hours]) => (
                <div
                  key={day}
                  className="flex justify-between items-center text-xs sm:text-sm py-2 sm:py-2.5 border-b border-white/5 last:border-0 gap-2"
                >
                  <span className="text-stone-300 whitespace-nowrap">
                    {day}
                  </span>
                  <span className="text-white font-semibold text-right">
                    {hours}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — form */}
          <div className="lg:col-span-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-7 md:p-8 lg:p-10">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-10 sm:py-16 text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-amber-500/20 flex items-center justify-center mb-5">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    className="w-8 h-8 sm:w-10 sm:h-10"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3
                  className="text-xl sm:text-2xl font-black text-white mb-2 sm:mb-3"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  Message Sent!
                </h3>
                <p className="text-stone-400 text-sm sm:text-base max-w-xs sm:max-w-sm">
                  Thanks for reaching out. One of our team will be in contact
                  with you within 24 hours.
                </p>
                <button
                  onClick={resetForm}
                  className="mt-6 sm:mt-8 bg-amber-500 hover:bg-amber-400 text-white font-bold px-7 py-3 rounded-lg text-sm tracking-wide uppercase transition-all duration-200"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <>
                <h3
                  className="text-xl sm:text-2xl font-black text-white mb-5 sm:mb-7"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  Request a Free Quote
                </h3>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 sm:space-y-5"
                >
                  {/* Name + Phone */}
                  <div className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-stone-400 text-xs font-bold uppercase tracking-widest mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        className="w-full border border-white/15 text-white placeholder-stone-600 rounded-xl px-3.5 sm:px-4 py-3 sm:py-3.5 text-sm focus:outline-none focus:border-amber-500 transition-all duration-200"
                        style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                      />
                    </div>
                    <div>
                      <label className="block text-stone-400 text-xs font-bold uppercase tracking-widest mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="07700 900000"
                        className="w-full border border-white/15 text-white placeholder-stone-600 rounded-xl px-3.5 sm:px-4 py-3 sm:py-3.5 text-sm focus:outline-none focus:border-amber-500 transition-all duration-200"
                        style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-stone-400 text-xs font-bold uppercase tracking-widest mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full border border-white/15 text-white placeholder-stone-600 rounded-xl px-3.5 sm:px-4 py-3 sm:py-3.5 text-sm focus:outline-none focus:border-amber-500 transition-all duration-200"
                      style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                    />
                  </div>

                  {/* Service dropdown */}
                  <div>
                    <label className="block text-stone-400 text-xs font-bold uppercase tracking-widest mb-1.5">
                      Service Required
                    </label>
                    <div className="relative">
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="w-full border border-white/15 rounded-xl px-3.5 sm:px-4 py-3 sm:py-3.5 text-sm focus:outline-none focus:border-amber-500 transition-all duration-200 appearance-none pr-10"
                        style={{
                          backgroundColor: "rgba(28,25,23,0.9)",
                          color: form.service ? "white" : "rgb(87,83,78)",
                        }}
                      >
                        <option value="" style={{ color: "#78716c" }}>
                          Select a service…
                        </option>
                        {services.map((s) => (
                          <option
                            key={s}
                            value={s}
                            style={{
                              color: "white",
                              backgroundColor: "#1c1917",
                            }}
                          >
                            {s}
                          </option>
                        ))}
                      </select>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#78716c"
                        strokeWidth={2}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-stone-400 text-xs font-bold uppercase tracking-widest mb-1.5">
                      Tell Us About Your Project *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Describe the work you need, location, size, timescale…"
                      className="w-full border border-white/15 text-white placeholder-stone-600 rounded-xl px-3.5 sm:px-4 py-3 sm:py-3.5 text-sm focus:outline-none focus:border-amber-500 transition-all duration-200 resize-none"
                      style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-amber-500 hover:bg-amber-400 active:scale-[0.98] disabled:opacity-60 text-white font-black py-3.5 sm:py-4 rounded-xl text-sm tracking-widest uppercase transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-amber-500/25 flex items-center justify-center gap-2.5 touch-manipulation"
                  >
                    {loading ? (
                      <>
                        <svg
                          className="animate-spin w-5 h-5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <>
                        Send My Enquiry
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2.5}
                          className="w-4 h-4 sm:w-5 sm:h-5"
                        >
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </>
                    )}
                  </button>

                  <p className="text-center text-stone-600 text-xs leading-relaxed">
                    By submitting this form you agree to our privacy policy. We
                    never share your details.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
