"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";

export default function GoogleReviews() {
  const reviews = [
    "/images/google-reviews/infinium-cc1.jpeg",
    "/images/google-reviews/infinium-c16.jpeg",
    "/images/google-reviews/infinium-cc.jpeg",
    "/images/google-reviews/sky9.jpeg",
    "/images/google-reviews/altitude.jpeg",
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Google Reviews</h2>

        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 2500 }}
          loop={true}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {reviews.map((img, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <Image
                  src={img}
                  alt="Google Review"
                  width={500}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
