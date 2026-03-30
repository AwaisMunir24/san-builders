"use client";
import { useState } from "react";

const images = [
  // Roofing
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    title: "Slate Roof Installation",
    loc: "London",
    tag: "Roofing",
  },
  {
    src: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=800&q=80",
    title: "Flat Roof Waterproofing",
    loc: "Manchester",
    tag: "Roofing",
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    title: "Roof Repair & Restoration",
    loc: "Leeds",
    tag: "Roofing",
  },

  // Flooring
  {
    src: "https://images.unsplash.com/photo-1562663474-6cbb3eaa4d14?w=800&q=80",
    title: "Hardwood Floor Fitting",
    loc: "Birmingham",
    tag: "Flooring",
  },
  {
    src: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80",
    title: "Luxury Vinyl Plank",
    loc: "Bristol",
    tag: "Flooring",
  },
  {
    src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80",
    title: "Underfloor Heating System",
    loc: "Sheffield",
    tag: "Flooring",
  },

  // Kitchens
  {
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    title: "Modern Kitchen Refit",
    loc: "London",
    tag: "Kitchens",
  },
  {
    src: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80",
    title: "Bespoke Kitchen Units",
    loc: "Nottingham",
    tag: "Kitchens",
  },
  {
    src: "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80",
    title: "Open Plan Kitchen",
    loc: "Liverpool",
    tag: "Kitchens",
  },

  // Sheds
  {
    src: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&q=80",
    title: "Custom Garden Shed",
    loc: "Oxford",
    tag: "Sheds",
  },
  {
    src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
    title: "Timber Workshop Build",
    loc: "Cambridge",
    tag: "Sheds",
  },
  {
    src: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80",
    title: "Storage Outbuilding",
    loc: "Bath",
    tag: "Sheds",
  },

  // Ramps
  {
    src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    title: "Disabled Access Ramp",
    loc: "Newcastle",
    tag: "Ramps",
  },
  {
    src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
    title: "Loading Bay Ramp",
    loc: "Coventry",
    tag: "Ramps",
  },

  // Driveways
  {
    src: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80",
    title: "Block Paving Driveway",
    loc: "London",
    tag: "Driveways",
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    title: "Resin Bound Surface",
    loc: "Surrey",
    tag: "Driveways",
  },
  {
    src: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80",
    title: "Tarmac Driveway Lay",
    loc: "Essex",
    tag: "Driveways",
  },

  // Painting
  {
    src: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&q=80",
    title: "Interior Decoration",
    loc: "London",
    tag: "Painting",
  },
  {
    src: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80",
    title: "Exterior Masonry Paint",
    loc: "Brighton",
    tag: "Painting",
  },
  {
    src: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&q=80",
    title: "Commercial Painting",
    loc: "Reading",
    tag: "Painting",
  },

  // Skimming
  {
    src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    title: "Plaster Skim Coat",
    loc: "Wolverhampton",
    tag: "Skimming",
  },
  {
    src: "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?w=800&q=80",
    title: "Ceiling Re-Skim",
    loc: "Derby",
    tag: "Skimming",
  },

  // Tiling
  {
    src: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80",
    title: "Bathroom Wall Tiling",
    loc: "London",
    tag: "Tiling",
  },
  {
    src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80",
    title: "Floor Tile Installation",
    loc: "Cardiff",
    tag: "Tiling",
  },
  {
    src: "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80",
    title: "Mosaic Splashback",
    loc: "Edinburgh",
    tag: "Tiling",
  },
];

const tagColors = {
  Roofing: "bg-slate-600",
  Flooring: "bg-amber-600",
  Kitchens: "bg-emerald-600",
  Sheds: "bg-lime-700",
  Ramps: "bg-blue-600",
  Driveways: "bg-stone-600",
  Painting: "bg-pink-600",
  Skimming: "bg-cyan-600",
  Tiling: "bg-violet-600",
};

export default function Gallery() {
  const [showAll, setShowAll] = useState(false);
  const [filter, setFilter] = useState("All");

  const tags = ["All", ...new Set(images.map((i) => i.tag))];
  const filtered =
    filter === "All" ? images : images.filter((i) => i.tag === filter);
  const displayed = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section id="gallery" className="py-20 bg-stone-50">
      <div className="max-w-[1440px] mx-auto px-5">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-amber-500 text-sm font-bold tracking-widest uppercase mb-4">
            <span className="w-6 h-px bg-amber-500" />
            Portfolio
            <span className="w-6 h-px bg-amber-500" />
          </span>
          <h2
            className="text-4xl md:text-5xl font-black text-stone-900 mb-4"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Our Featured Projects
          </h2>
          <p className="text-stone-500 text-lg max-w-xl mx-auto">
            From roofing to tiling, driveways to kitchens — crafted with
            precision and pride across the UK.
          </p>
        </div>

        {/* Filter Tags */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => {
                setFilter(tag);
                setShowAll(false);
              }}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                filter === tag
                  ? "bg-stone-900 text-white shadow-lg scale-105"
                  : "bg-white text-stone-600 border border-stone-200 hover:border-stone-400"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((img, i) => (
            <div
              key={`${img.title}-${i}`}
              className="group relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-400 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-60">
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {/* Tag badge */}
                <span
                  className={`absolute top-4 left-4 text-white text-xs font-bold px-3 py-1 rounded-full ${
                    tagColors[img.tag] || "bg-stone-700"
                  }`}
                >
                  {img.tag}
                </span>
              </div>

              {/* Card body */}
              <div className="p-5 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-stone-900 text-base">
                    {img.title}
                  </h3>
                  <p className="text-sm text-stone-400 mt-0.5 flex items-center gap-1">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      className="w-3.5 h-3.5"
                    >
                      <path d="M12 21s-8-7.5-8-12a8 8 0 1116 0c0 4.5-8 12-8 12z" />
                    </svg>
                    {img.loc}, UK
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show more/less + count */}
        <div className="mt-12 text-center">
          {filtered.length > 6 && (
            <button
              className="inline-flex items-center gap-2 bg-stone-900 hover:bg-amber-500 text-white font-bold px-8 py-4 rounded transition-all duration-200 text-sm tracking-wide uppercase"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll
                ? "Show Less"
                : `Load More (${filtered.length - 6} remaining)`}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                className={`w-4 h-4 transition-transform ${showAll ? "rotate-180" : ""}`}
              >
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          )}
          <p className="text-stone-400 text-sm mt-4">
            Showing {displayed.length} of {filtered.length} projects
          </p>
        </div>
      </div>
    </section>
  );
}
