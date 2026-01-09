// app/components/SubscribeButton.jsx
"use client";

import { ArrowRight } from "lucide-react";

export default function SubscribeButton() {
  const handleSubscribe = () => {
    alert("Subscribed to SURGE events!");
  };

  return (
    <button
      onClick={handleSubscribe}
      className="text-[#ccff00] font-black uppercase hover:text-white transition-colors active:scale-95 active:text-white"
      suppressHydrationWarning
    >
      <ArrowRight size={24} />
    </button>
  );
}