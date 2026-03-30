"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const reviews = [
  {
    name: "James Hartley",
    role: "Property Developer",
    text: "Wulfrun delivered our 12-unit apartment block on time and within budget. The structural quality is outstanding — we've already commissioned our next project with them.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80",
  },
  {
    name: "Sarah Mitchell",
    role: "Homeowner",
    text: "Our home extension was handled with incredible professionalism. The team kept us informed every step of the way. Absolutely stunning results.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
  },
  {
    name: "Mark Thompson",
    role: "Commercial Client",
    text: "We contracted Wulfrun for our new warehouse facility. Their attention to detail and commitment to safety standards set them apart from every other firm we considered.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80",
  },
  {
    name: "Priya Sharma",
    role: "Architect",
    text: "As an architect, I have high expectations. Wulfrun exceeded them — they translated my blueprints into reality with precision and craftsmanship I rarely see.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=80&q=80",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 bg-stone-900 relative overflow-hidden"
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C%2Fsvg%3E\")",
        }}
      />

      <div className="max-w-[1440px] mx-auto px-5 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-amber-400 text-sm font-bold tracking-widest uppercase mb-4">
            <span className="w-6 h-px bg-amber-400" />
            Client Stories
            <span className="w-6 h-px bg-amber-400" />
          </span>
          <h2
            className="text-4xl md:text-5xl font-black text-white mb-4"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            What Our Clients Say
          </h2>
          <p className="text-stone-400 text-lg max-w-xl mx-auto">
            Trusted by homeowners, developers, and commercial clients across the
            UK.
          </p>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
          }}
          pagination={{ clickable: true, el: ".testimonial-pagination" }}
          className="pb-12"
        >
          {reviews.map((rev, i) => (
            <SwiperSlide key={i}>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8 h-full backdrop-blur-sm hover:bg-white/10 transition-colors duration-300">
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: rev.rating }).map((_, j) => (
                    <svg
                      key={j}
                      viewBox="0 0 24 24"
                      fill="#f59e0b"
                      className="w-5 h-5"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-stone-300 leading-relaxed text-base mb-7 italic">
                  "{rev.text}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-amber-500/40"
                  />
                  <div>
                    <p className="font-bold text-white text-sm">{rev.name}</p>
                    <p className="text-stone-400 text-xs">{rev.role}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Pagination */}
        <div className="testimonial-pagination flex justify-center gap-2 mt-2" />
      </div>

      <style>{`
        .testimonial-pagination .swiper-pagination-bullet {
          width: 8px; height: 8px; background: rgba(255,255,255,0.25); opacity: 1; transition: all 0.3s;
        }
        .testimonial-pagination .swiper-pagination-bullet-active {
          background: #f59e0b; width: 24px; border-radius: 4px;
        }
      `}</style>
    </section>
  );
}
