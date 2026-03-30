"use client";

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-white">
      {/* Main footer */}
      <div className="max-w-[1440px] mx-auto px-5 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 bg-amber-500 rounded flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              </svg>
            </div>
            <span
              className="text-xl font-extrabold"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              SAN BUILDERS{" "}
              <span className="text-amber-500">AND CONTRACTORS LTD</span>
            </span>
          </div>
          <p className="text-stone-400 leading-relaxed max-w-sm mb-6">
            Building the future with precision, integrity, and craftsmanship.
            From residential homes to commercial towers — we deliver excellence.
          </p>
          <div className="flex gap-3">
            {["facebook", "twitter", "instagram", "linkedin"].map((s) => (
              <a
                key={s}
                href="#"
                className="w-9 h-9 rounded-full border border-stone-700 hover:border-amber-500 hover:bg-amber-500 flex items-center justify-center text-stone-400 hover:text-white transition-all duration-200"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4"
                >
                  {s === "facebook" && (
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                  )}
                  {s === "twitter" && (
                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                  )}
                  {s === "instagram" && (
                    <>
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"
                      />
                      <line
                        x1="17.5"
                        y1="6.5"
                        x2="17.51"
                        y2="6.5"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </>
                  )}
                  {s === "linkedin" && (
                    <>
                      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </>
                  )}
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-bold text-white mb-5 tracking-wide">Services</h4>
          <ul className="space-y-3 text-stone-400 text-sm">
            {[
              "Residential Construction",
              "Commercial Buildings",
              "Infrastructure",
              "Renovation & Refurb",
              "Project Management",
            ].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="hover:text-amber-400 transition-colors duration-150 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold text-white mb-5 tracking-wide">Contact</h4>
          <ul className="space-y-4 text-stone-400 text-sm">
            {[
              {
                icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z",
                text: "Wolverhampton West Midlands United Kingdom",
              },
              {
                icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
                text: " 07482020223",
              },
              {
                icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
                text: "sanbuildersandconstructors@gmail.com",
              },
            ].map(({ icon, text }, i) => (
              <li key={i} className="flex gap-3 items-start">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth={1.8}
                  className="w-4 h-4 mt-0.5 shrink-0"
                >
                  <path d={icon} />
                </svg>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-stone-800">
        <div className="max-w-[1440px] mx-auto px-5 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-stone-500 text-sm">
          <p>© 2026 SAN BUILDERS AND CONTRACTORS LTD. All rights reserved.</p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service", "Cookies"].map((item) => (
              <a
                key={item}
                href="#"
                className="hover:text-amber-400 transition-colors duration-150"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
