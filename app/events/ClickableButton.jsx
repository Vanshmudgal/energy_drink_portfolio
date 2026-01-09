// app/components/ClickableButton.jsx
"use client";

import { Ticket } from "lucide-react";

export default function ClickableButton({ 
  children, 
  disabled = false,
  onClick,
  className = "",
  icon = null,
  eventName = ""
}) {
  const handleClick = () => {
    if (!disabled && onClick) {
      onClick();
    } else if (!disabled && eventName) {
      alert(`Getting tickets for ${eventName}!`);
    }
  };

  return (
    <button
      disabled={disabled}
      onClick={handleClick}
      className={`flex items-center gap-2 px-6 py-3 font-bold uppercase transition-all active:scale-95 ${className}`}
      suppressHydrationWarning
    >
      {children}
      {icon === "ticket" && <Ticket size={18} />}
    </button>
  );
}