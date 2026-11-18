"use client";

import Image from "next/image";
import { useState } from "react";

export default function LocationAdvantages() {
  const [open, setOpen] = useState(0);

  const accordionData = [
    {
      title: "Top Schools",
      items: [
        "Reeds World School (CBSE) - 250 m",
        "Amrita Vidyalayam (CBSE) - 500 m",
        "The NGP School (CBSE) - 2.5 km",
        "Anan International School (CBSE) - 3 km",
        "Chandramari International School (CBSE) - 3.5 km",
      ],
    },
    {
      title: "Top Colleges",
      items: [
        "PSG College of Arts and Science - 5.7 km",
        "GRD College of Arts and Science - 6.9 km",
        "Coimbatore Medical College - 7.5 km",
        "Coimbatore Institute of Technology - 7 km",
      ],
    },
    {
      title: "Top Hospitals",
      items: [
        "Kovai Medical Center & Hospital - 4.7 km",
        "Aravind Eye Hospital - 7.3 km",
        "Lotus Eye Hospital - 8.1 km",
        "Royal Care Hospital - 12.9 km",
      ],
    },
    {
      title: "IT Parks, Shopping & Entertainment",
      items: [
        "Global Tech Park - 3 km",
        "SVB Tech Park - 5 km",
        "TIDEL Park Coimbatore - 8 km",
        "Fun Republic Mall - 11 km",
      ],
    },
    {
      title: "Connectivity",
      items: [
        "Avinashi Road - 3 km",
        "Kalapatti Main Road - 3 km",
        "Coimbatore International Airport - 6 km",
      ],
    },
  ];

  const toggleAccordion = (index) => {
    setOpen(open === index ? null : index);
  };

  return (
    <section
      id="location"
      className="w-full max-w-7xl mx-auto px-4 lg:px-6 py-8"
    >
      {/* TOP ROW */}
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* LEFT - IMAGE */}
        <div className="relative w-full h-[400px] lg:h-[550px] rounded-lg overflow-hidden">
          <Image
            src="/images/projects/harmony/map.webp"
            alt="Location Advantages"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* RIGHT - ACCORDION */}
        <div>
          <h4 className="subheading w-full text-center mb-8">
            Location Advantages
          </h4>

          <div className="flex flex-col gap-4">
            {accordionData.map((data, index) => (
              <div key={index} className="border rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex justify-between items-center px-5 py-4 bg-gray-100 font-semibold text-left"
                >
                  <span>{data.title}</span>

                  <span className="text-xl shrink-0 ml-4">
                    {open === index ? "−" : "+"}
                  </span>
                </button>

                {open === index && (
                  <div className="px-5 py-4 bg-white">
                    <ul className="flex flex-col gap-3">
                      {data.items.map((item, i) => (
                        <li key={i} className="flex gap-3 items-start">
                          <span className="gold-text">*</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MAP - FULL WIDTH NEXT ROW */}
      <div className="relative w-full h-[450px] lg:h-[550px] mt-10 rounded-lg overflow-hidden">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.8204562968735!2d77.0534824!3d11.071648800000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f9c1b0dc8787%3A0xee465f0e785c86!2sInfinium%20Harmony!5e1!3m2!1sen!2sin!4v1793438234202!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Infinium Harmony Location"
        />
      </div>
    </section>
  );
}
