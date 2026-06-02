"use client";
import { useState } from "react";

const cardData = [
  {
    id: "01",
    title: "Infinite Flow",
    content:
      "Every Infinihome is designed with efficient layouts that eliminate space wastage, ensuring seamless movement and purposeful living.",
  },
  {
    id: "02",
    title: "Infinite Quality",
    content:
      "Built with superior materials and premium fittings, each home reflects our unwavering commitment to long-lasting quality.",
  },
  {
    id: "03",
    title: "Infinite Comfort",
    content:
      "Thoughtfully planned interiors with future-ready design and smart features offer enhanced security, flexibility, and ease of living.",
  },
  {
    id: "04",
    title: "Infinite Joy",
    content:
      "From curated amenities to vibrant community spaces, everything is designed to inspire happiness and everyday well-being.",
  },
  {
    id: "05",
    title: "Infinite Peace",
    content:
      "Vaastu-aligned planning brings a sense of harmony, balance, and positive energy to every corner of your home.",
  },
];

export default function InfiniteCarousel() {
  const [current, setCurrent] = useState(0);

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + cardData.length) % cardData.length);
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % cardData.length);
  };

  const getCard = (index, isFilled) => {
    const item = cardData[index % cardData.length];
    return (
      <div
        key={item.id}
        className={`w-full max-w-[520px] min-h-[320px] rounded-lg p-6 shadow-md transition-all ${
          isFilled
            ? "bg-[#0C2851] text-white"
            : "border border-[#0C2851] text-[#0C2851] bg-white"
        }`}
      >
        <h3 className="text-4xl font-serif mb-2">{item.id}</h3>
        <h4 className="text-2xl font-serif mb-4">{item.title}</h4>
        <p className="text-base leading-relaxed">{item.content}</p>
      </div>
    );
  };

  return (
    <section className="w-full px-4 py-0 text-[#0C2851]">
      <h2
        className="text-[40px] md:text-[80px] lg:text-[80px] font-serif font-medium leading-[1.1] text-center md:text-left max-w-6xl mx-auto mb-16"
        style={{ marginTop: "150px" }}
      >
        Here’s what you can expect from an Infinihome
      </h2>
      {/* Arrows + Cards Row */}
      <div
        className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-6 px-4"
        style={{ marginTop: "120px" }}
      >
        {/* Arrows Row */}
        <div className="flex gap-4 mt-6 ml-6" style={{ marginTop: "0px" }}>
          <button
            onClick={handlePrev}
            className="w-[100px] h-[100px] rounded-full border border-[#D4A656] 
               text-[#D4A656] text-lg flex items-center justify-center 
               hover:bg-[#fff7e6] transition"
            style={{ borderWidth: "2px" }}
          >
            ←
          </button>
          <button
            onClick={handleNext}
            className="w-[100px] h-[100px] rounded-full border border-[#D4A656] 
               text-[#D4A656] text-lg flex items-center justify-center 
               hover:bg-[#fff7e6] transition"
            style={{ borderWidth: "2px" }}
          >
            →
          </button>
        </div>

        {/* Carousel Cards */}
        <div className="flex flex-wrap md:flex-nowrap gap-6">
          {getCard(current, true)}
          {getCard(current + 1, false)}
        </div>
      </div>
      <section
        className="relative w-full  flex items-center justify-center"
        style={{ marginTop: "100px" }}
      >
        {/* Background Text */}
        <h1
          className="absolute top-[-20px] sm:top-[-30px] md:top-[-45px] 
       left-1/2 -translate-x-1/2 
       text-[64px] sm:text-[100px] md:text-[200px] 
       leading-none text-[#1B2A50] font-serif 
       z-0 select-none pointer-events-none text-center"
        >
          Infinihomes
        </h1>

        {/* Foreground Image - Desktop */}
        <img
          src="/images/infinium/re.png"
          alt="Infinihome Couple Desktop"
          className="hidden md:block relative z-10 w-[1106px] h-[575px] object-cover rounded-lg shadow-lg"
        />

        {/* Foreground Image - Mobile */}
        <img
          src="/images/infinium/re-650.png"
          alt="Infinihome Couple Mobile"
          className="block md:hidden relative z-10 w-[90%] max-w-[400px] object-cover rounded-lg shadow-lg"
        />
      </section>
    </section>
  );
}
