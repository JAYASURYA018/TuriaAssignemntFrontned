import React from "react";

export default function Input({ className, ...rest }) {
  return (
    <input
      {...rest}
      className={`w-full px-3 py-2 rounded-md border border-gray-300 bg-white/90 focus:bg-white shadow-sm focus:ring-2 focus:ring-[var(--primary-light)] outline-none transition-all ${className}`}
    />
  );
}
