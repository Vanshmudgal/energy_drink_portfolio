"use client"; // Add this at the top

import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import HeroSlider from "./HeroSlider";
import Image from "next/image";

// Import images
import blue_volte from "./blue_volte.png";
import citrus_kick from "./citrus_kick.png";
import crimson_rush from "./crimson_rush.png";
import dark_grape from "./dark_grape.png";
import solar_flare from "./solar_flare.png";
import zero_ultra from "./zero_ultra.png";

const products = [
  {
    id: 1,
    name: "ORIGINAL SURGE",
    flavor: "Citrus Kick",
    color: "bg-[#ccff00]",
    text: "text-[#ccff00]",
    image: citrus_kick,
  },
  {
    id: 2,
    name: "CRIMSON RUSH",
    flavor: "Sour Berry",
    color: "bg-red-600",
    text: "text-red-500",
    image: crimson_rush,
  },
  {
    id: 3,
    name: "ZERO ULTRA",
    flavor: "Zero Sugar",
    color: "bg-white",
    text: "text-white",
    image: zero_ultra,
  },
  {
    id: 4,
    name: "BLUE VOLT",
    flavor: "Electric Raspberry",
    color: "bg-cyan-400",
    text: "text-cyan-400",
    image: blue_volte,
  },
  {
    id: 5,
    name: "SOLAR FLARE",
    flavor: "Tropical Punch",
    color: "bg-orange-500",
    text: "text-orange-500",
    image: solar_flare,
  },
  {
    id: 6,
    name: "NIGHT OPS",
    flavor: "Dark Grape",
    color: "bg-purple-600",
    text: "text-purple-500",
    image: dark_grape,
  },
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navbar transparent={!isScrolled} />
      <HeroSlider />
      
      {/* PRODUCTS SECTION - Fixed */}
      <section className="py-16 px-6 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-[#ccff00] tracking-[0.4em] uppercase mb-4">
            The Lineup
          </h2>
          <h3 className="text-4xl md:text-6xl font-black italic uppercase">
            Choose Your Fuel
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-[#151515] border border-white/10 rounded-2xl overflow-hidden hover:scale-[1.02] transition-transform duration-300"
            >
              {/* IMAGE */}
              <div className="relative h-64">
                <div
                  className={`absolute inset-0 blur-[100px] opacity-30 ${product.color}`}
                />
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain p-6"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              {/* TEXT */}
              <div className="p-6">
                <p className="text-gray-400 text-xs uppercase tracking-widest mb-2">
                  {product.flavor}
                </p>
                <h4
                  className={`text-2xl font-black italic uppercase ${product.text}`}
                >
                  {product.name}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-500 border-t border-white/10">
        <p className="text-sm">© 2024 SURGE Energy. All rights reserved.</p>
      </footer>
    </div>
  );
}