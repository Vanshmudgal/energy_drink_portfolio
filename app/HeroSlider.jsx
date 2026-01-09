"use client";

import { useState, useEffect } from "react";


const slides = [
  {
    id: 1,
    title: "DEFY GRAVITY",
    subtitle: "OWN THE AIR",
    image: "https://images.unsplash.com/photo-1664494130837-14e0473ed284?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  
   {  // ⚠️ LOOK HERE - DUPLICATE id: 2
    id: 2,
    title: "PURE ADRENALINE",
    subtitle: "FUEL YOUR PASSION",
    image: "https://images.unsplash.com/photo-1565992441121-4367c2967103?q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: 3,  // ⚠️ DUPLICATE! Should be id: 3
    title: "SYSTEM OVERLOAD",
    subtitle: "ELECTRIFY THE NIGHT",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1920&auto=format&fit=crop",
  }
]

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 6000);

    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);

    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section className="relative h-screen md:h-[90vh] overflow-hidden pt-16 md:pt-0">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />

          <div className="relative h-full flex flex-col justify-center px-6 md:px-24">
            <p className="text-[#ccff00] tracking-[0.4em] uppercase mb-4">
              {slide.subtitle}
            </p>
            <h1 className="text-5xl md:text-8xl font-black italic">
              {slide.title}
            </h1>
          </div>
        </div>
      ))}
    </section>
  );
}