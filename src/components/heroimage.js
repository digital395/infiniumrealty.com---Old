"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { FaTimes } from "react-icons/fa";

export default function Heroimage() {
  const [showHero, setShowHero] = useState(false);

  useEffect(() => {
    // Check if popup was already shown in this browser session
    const hasSeenPopup = sessionStorage.getItem("heroImageShown");

    if (!hasSeenPopup) {
      setShowHero(true); // Show popup first time in this session
      sessionStorage.setItem("heroImageShown", "true"); // Mark as shown
    }
  }, []);

  if (!showHero) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      {/* Popup box */}
      <div className="relative bg-white p-2 rounded-lg shadow-lg max-w-[90vw] md:max-w-[400px]">
        {/* Hero Image with link */}
        <a href="/projects/infinium-lotus-meadows">
          <Image
            src="/images/new-banner/hero-image.jpg"
            alt="Hero Banner"
            width={400}
            height={800}
            className="w-full h-auto object-contain rounded-md cursor-pointer"
          />
        </a>

        {/* Close Button */}
        <button
          onClick={() => setShowHero(false)}
          className="absolute -top-3 -right-3 bg-black text-white p-2 rounded-full hover:bg-gray-800 transition"
        >
          <FaTimes size={16} />
        </button>
      </div>
    </div>
  );
}
