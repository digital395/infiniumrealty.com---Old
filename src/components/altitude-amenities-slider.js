"use client";

import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";

export default function Amenities() {
  const iconColor = "#b48843";

  const indoorAmenities = [
    "Mini Theatre",
    "Party Hall",
    " Gym",
    "Badminton Court",
    "Steam Room",
    "Sauna",
    " Learning Centre",
    " Business Centre",
    "Meeting Room",
    "Visitor's Lounge Room & Reception",
    "Yoga Room",
    "Aerobics Room",
  ];

  const outdoorAmenities = [
    "Swimming Pool",
    "Stepped Reflective Pool",
    "Jacuzzi",
    "Social Plaza",
    "Multipurpose Turf",
    "Pickle Ball Court",
    "Amphitheatre",
    "Feature Wall Garden",
    "Aroma Garden",
    "Garden of Time",
    "Lawn Mound",
    "Reflexology Pathway",
    "Vine Walk",
    "Nexus Trail",
    "Nomad Hub",
    "Seating Alcove",
    "Elder's Alcove",
    "Outdoor Gym",
    "Jogging Track",
    "Bus Bay",
    "Outdoor Raised Deck",
    "Stepping Pods",
    "Play Tunnel",
    "Outdoor Chess",
    "Play Lawn",
    "Outdoor Kids Play Area",
    "Tot Lot",
    "Tire Climbing",
    "Rock Climbing",
    "Rope Climbing",
    "EV Charging Provision",
  ];

  const servicesAmenities = [
    "Security Room",
    "Maid’s Room",
    "Driver’s Room",
    "Rain Water Harvesting",
    "Water Softening Plant",
    "Sewage Treatment Plant",
    "CCTV Surveillance",
    "24 x 7 Security",
    "Intercom Provision",
    "Outdoor Landscape",
    "Well-defined Driveway",
    "App Based Entry/Exit Controls",
    "Featured Lighting for Elevation",
    "Power Backup",
    "Visitor’s Parking",
  ];

  const [showIndoor, setShowIndoor] = useState(false);
  const [showOutdoor, setShowOutdoor] = useState(false);
  const [showServices, setShowServices] = useState(false);

  const renderList = (items, showAll) =>
    (showAll ? items : items.slice(0, 10)).map((item, i) => (
      <li key={i} className="flex items-start gap-3">
        <FaCheckCircle style={{ color: iconColor }} className="mt-1 text-lg" />
        <span>{item}</span>
      </li>
    ));

  return (
    <section id="amenities" className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
          Amenities
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Indoor */}
          <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.02]">
            <h3 className="text-xl font-semibold mb-6 text-[#b48843]">
              Indoor Amenities
            </h3>

            <ul className="space-y-3 text-gray-700">
              {renderList(indoorAmenities, showIndoor)}
            </ul>

            {!showIndoor && (
              <button
                onClick={() => setShowIndoor(true)}
                className="mt-6 text-[#b48843] font-semibold hover:underline"
              >
                Read More →
              </button>
            )}
          </div>

          {/* Outdoor */}
          <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.02]">
            <h3 className="text-xl font-semibold mb-6 text-[#b48843]">
              Outdoor Amenities
            </h3>

            <ul className="space-y-3 text-gray-700">
              {renderList(outdoorAmenities, showOutdoor)}
            </ul>

            {!showOutdoor && (
              <button
                onClick={() => setShowOutdoor(true)}
                className="mt-6 text-[#b48843] font-semibold hover:underline"
              >
                Read More →
              </button>
            )}
          </div>

          {/* Services */}
          <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.02]">
            <h3 className="text-xl font-semibold mb-6 text-[#b48843]">
              Services
            </h3>

            <ul className="space-y-3 text-gray-700">
              {renderList(servicesAmenities, showServices)}
            </ul>

            {!showServices && (
              <button
                onClick={() => setShowServices(true)}
                className="mt-6 text-[#b48843] font-semibold hover:underline"
              >
                Read More →
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
