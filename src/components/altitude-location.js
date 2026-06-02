"use client";

import Image from "next/image";
import { useState } from "react";

export default function AltitudeLocation() {

  const [open, setOpen] = useState(0);

  const accordionData = [
    {
      title: " Schools (5 Kms Drive)",
      items: [
        "The Camford International School",
        "K’sirs International School",
        "C.M.S Matriculation Higher Secondary School",
        "Narayana eTechno School",
        "Lisieux CMS School",
        "Sri Chaitanya Techno School",
      ],
    },
    {
      title: " Colleges (5 Kms Drive)",
      items: [
        "Kumaraguru College (KCT)",
        "PSG College Of Technology",
        "CMS College",
        "SNS College of Engineering",
      ],
    },
    {
      title: " Hospitals (5 Kms Drive)",
      items: [
        "KG Speciality Centre",
        "Sri Ramakrishna Hospital",
        "Kongunadu Hospital – Sathy Road (Upcoming)",
        "Surya Hospital",
      ],
    },
    {
      title: "Shopping, Entertainment & IT Parks",
      items: [
        "Prozone Mall",
        "CHIL SEZ - KGISL",
        "KCT Tech Park",
        "Adithya Tech Park",
      ],
    },
  ];

  const toggleAccordion = (index) => {
    setOpen(open === index ? null : index);
  };

  return (
    <section id="location" className="w-full flex flex-col pt-2 gap-8">

      <h4 className="subheading w-full text-center">Location Advantages</h4>

      <div className="grid lg:grid-cols-2 gap-10">

        {/* LEFT SIDE IMAGE */}
        <div className="relative min-h-[350px] w-full">
          <Image
            src="/images/projects/altitude/gallery/Shot_04_RK Mills.jpg"
            fill
            priority
            quality={100}
            className="object-cover rounded-lg"
            alt="Altitude Location"
          />
        </div>

        {/* RIGHT SIDE ACCORDION */}
        <div className="flex flex-col gap-4">

          {accordionData.map((data, index) => (
            <div
              key={index}
              className="border rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full flex justify-between items-center px-5 py-4 bg-gray-100 font-semibold"
              >
                {data.title}
                <span className="text-xl">
                  {open === index ? "-" : "+"}
                </span>
              </button>

              {open === index && (
                <div className="px-5 py-4 bg-white">
                  <ul className="flex flex-col gap-3">
                    {data.items.map((item, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <span className="gold-text">*</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>
          ))}

        </div>

      </div>

      {/* GOOGLE MAP */}

      <div className="relative w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.9656141240225!2d76.9914787!3d11.0514481!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba85947553add09%3A0x5b746d547b34e069!2sInfinium%20Altitude!5e1!3m2!1sen!2sin!4v1770877882446!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: 0 }}
          loading="lazy"
          className="rounded-lg"
        ></iframe>
      </div>

    </section>
  );
}