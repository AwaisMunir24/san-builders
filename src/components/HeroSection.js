"use client";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    // Roofing – rooftop / tiles
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1440&q=80",
    heading: "Roofing You Can Rely On",
    sub: "Expert slate, tile & flat roof installations across the UK",
    cta: "Our Roofing Work",
  },
  {
    // Kitchen remodel
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1440&q=80",
    heading: "Beautiful Kitchens Built For Life",
    sub: "Bespoke kitchen fitting and full refurbishments to your specification",
    cta: "See Kitchens",
  },
  {
    // Driveway / exterior
    src: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1440&q=80",
    heading: "Driveways That Impress",
    sub: "Block paving, resin & tarmac driveways installed to perfection",
    cta: "View Driveways",
  },
  {
    // Flooring – hardwood
    src: "https://images.unsplash.com/photo-1562663474-6cbb3eaa4d14?w=1440&q=80",
    heading: "Flawless Floors, Every Time",
    sub: "Hardwood, vinyl, tiling & underfloor heating specialists",
    cta: "Explore Flooring",
  },
  {
    // Interior painting
    src: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=1440&q=80",
    heading: "Painting & Finishing Done Right",
    sub: "Interior decoration, skimming & exterior masonry coating",
    cta: "Get a Quote",
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        navigation={{
          nextEl: ".hero-next",
          prevEl: ".hero-prev",
        }}
        pagination={{ clickable: true, el: ".hero-pagination" }}
        onSlideChange={(s) => setActiveIndex(s.realIndex)}
        className="w-full h-full"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i} className="relative w-full h-full">
            {/* Background image */}
            <div
              className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-[8000ms]"
              style={{ backgroundImage: `url(${slide.src})` }}
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />
            {/* Content */}
            <div className="relative h-full flex items-center max-w-[1440px] mx-auto">
              <div className="w-full mx-auto px-5">
                <div className="max-w-2xl">
                  <div
                    className="inline-flex items-center gap-2 mb-5 text-amber-400 text-sm font-semibold tracking-widest uppercase"
                    style={{
                      opacity: activeIndex === i ? 1 : 0,
                      transition: "opacity 0.8s 0.3s",
                    }}
                  >
                    <span className="w-8 h-px bg-amber-400 inline-block" />
                    SAN BUILDERS AND CONTRACTORS LTD
                  </div>
                  <h2
                    className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-none mb-6"
                    style={{
                      fontFamily: "'Georgia', serif",
                      textShadow: "0 2px 20px rgba(0,0,0,0.4)",
                    }}
                  >
                    {slide.heading}
                  </h2>
                  <p className="text-lg md:text-xl text-white/80 mb-10 max-w-lg leading-relaxed">
                    {slide.sub}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href="#gallery"
                      className="bg-amber-500 hover:bg-amber-400 text-white font-bold px-8 py-4 rounded text-sm tracking-wide uppercase transition-all duration-200 shadow-lg hover:shadow-amber-500/30 hover:-translate-y-0.5"
                    >
                      {slide.cta}
                    </a>
                    <a
                      href="#contact"
                      className="border-2 border-white/60 hover:border-white text-white font-bold px-8 py-4 rounded text-sm tracking-wide uppercase transition-all duration-200 hover:bg-white/10"
                    >
                      Free Consultation
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Nav Arrows */}
      <button className="hero-prev absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-amber-500 border border-white/30 text-white flex items-center justify-center transition-all duration-200 hover:scale-110">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          className="w-5 h-5"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button className="hero-next absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-amber-500 border border-white/30 text-white flex items-center justify-center transition-all duration-200 hover:scale-110">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          className="w-5 h-5"
        >
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Pagination dots */}
      <div className="hero-pagination absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2" />

      {/* Slide counter */}
      <div className="absolute bottom-8 right-6 md:right-10 z-20 text-white/60 text-sm font-mono">
        <span className="text-white text-xl font-bold">
          {String(activeIndex + 1).padStart(2, "0")}
        </span>{" "}
        / {String(slides.length).padStart(2, "0")}
      </div>

      {/* Stats bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/60 to-transparent pt-16 pb-6 pointer-events-none">
        <div className="max-w-[1440px] mx-auto px-5">
          <div className="hidden md:grid grid-cols-4 gap-px bg-white/10 rounded-lg overflow-hidden max-w-3xl">
            {[
              { num: "25+", label: "Years Experience" },
              { num: "500+", label: "Projects Done" },
              { num: "98%", label: "Client Satisfaction" },
              { num: "50+", label: "Expert Team" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white/5 backdrop-blur-sm px-5 py-4 text-white"
              >
                <div className="text-2xl font-black text-amber-400">
                  {stat.num}
                </div>
                <div className="text-xs text-white/60 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .hero-pagination .swiper-pagination-bullet {
          width: 8px; height: 8px; background: rgba(255,255,255,0.4); opacity: 1; border-radius: 4px; transition: all 0.3s;
        }
        .hero-pagination .swiper-pagination-bullet-active {
          background: #f59e0b; width: 28px;
        }
      `}</style>
    </section>
  );
}
