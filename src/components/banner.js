// components/Banner.js

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";

const bannerItems = [
  {
    url: "/projects/infinium-harmony",
    desktopImage: "/images/banners/harmony-desktop1.jpeg",
    mobileImage: "/images/banners/harmony-phone1.jpeg",
    alt: "Harmony",
  },
    {
    url: "/projects/4bhk-villas-for-sale-coimbatore-central-16",
    desktopImage: "/images/banners/central-desktop.jpeg",
    mobileImage: "/images/banners/central-phone.jpeg",
    alt: "Central 16",
  },
  {
    url: "/",
    desktopImage: "/images/banners/desktop-new-1.webp",
    mobileImage: "/images/banners/phone-new-1.webp",
    alt: "Infinium Realty",
  },
  {
    url: "https://onelifehomes.com/",
    desktopImage: "/images/banners/Onelife-banner.webp",
    mobileImage: "/images/banners/Onelife-banner-phone.webp",
    alt: "Onelife",
  },

  {
    url: "/projects/infinium-altitude-apartments",
    desktopImage: "/images/banners/altidue-desktop.webp",
    mobileImage: "/images/banners/altidue-mobile.webp",
    alt: "Altitude ",
  },

  // {
  //   url: "/projects/infinium-lotus-meadows",
  //   desktopImage: "/images/batch-new-banner/desktop-lm-apt.jpg",
  //   mobileImage: "/images/batch-new-banner/mobile-lm-apt.jpg",
  //   alt: "Lotus apartment Banner Images",
  // },
];

// Custom arrow styles
const arrowButtonClass =
  "absolute z-10 top-1/2 -translate-y-1/2 bg-[#1A0F54] text-white rounded-full w-10 h-10 flex items-center justify-center cursor-pointer shadow-md";

const renderArrowPrev = (onClickHandler, hasPrev, label) =>
  hasPrev && (
    <button
      type="button"
      onClick={onClickHandler}
      title={label}
      className={`${arrowButtonClass} left-4`}
    >
      <FaChevronLeft />
    </button>
  );

const renderArrowNext = (onClickHandler, hasNext, label) =>
  hasNext && (
    <button
      type="button"
      onClick={onClickHandler}
      title={label}
      className={`${arrowButtonClass} right-4`}
    >
      <FaChevronRight />
    </button>
  );

export default function Banner() {
  const [showPopup, setShowPopup] = useState(false);
  useEffect(() => {
    // Run only in browser
    if (typeof window !== "undefined") {
      // Check popup already shown
      const popupShown = sessionStorage.getItem("altitudePopupShown");

      // If not shown
      if (!popupShown) {
        // Save immediately
        sessionStorage.setItem("altitudePopupShown", "true");

        // Open popup after 3 sec
        const timer = setTimeout(() => {
          setShowPopup(true);
        }, 3000);

        return () => clearTimeout(timer);
      }
    }
  }, []);
  const carouselSettings = {
    showArrows: true,
    autoPlay: true,
    verticalSwipe: "standard",
    swipeable: true,
    preventMovementUntilSwipeScrollTolerance: true,
    swipeScrollTolerance: 50,
    showIndicators: false,
    showThumbs: false,
    infiniteLoop: true,
    showStatus: false,
    interval: 5000,
    transitionTime: 1000,
    renderArrowPrev,
    renderArrowNext,
  };

  return (
    <>
      {/* Popup 
      {showPopup && (
        <div className="fixed inset-0 z-[9999] bg-black/70 flex items-center justify-center p-4">
         
          <div className="relative">
         
            <button
              onClick={() => setShowPopup(false)}
              className="absolute -top-3 -right-3 bg-white text-black rounded-full w-8 h-8 flex items-center justify-center z-20 shadow-lg"
            >
              <FaTimes size={14} />
            </button>

      
            <Link href="/projects/infinium-altitude-apartments">
              <Image
                src="/images/banners/altitude-roadblock-banner.webp"
                alt="Popup Banner"
                width={350}
                height={350}
                priority
                className="rounded-2xl cursor-pointer object-cover"
              />
            </Link>
          </div>
        </div>
      )}
*/}
<section id="home" className="banner w-full">
  <div className="mx-auto">

    {/* Desktop Carousel */}
    <Carousel {...carouselSettings} className="hidden lg:block">
      {bannerItems.map((item, index) => {
        const content = (
          <div className="relative">
            <Image
              className="h-[90vh] w-full object-contain object-top"
              alt={item.alt}
              src={item.desktopImage}
              width={1920}
              height={1080}
              priority={index === 0}
              quality={100}
            />
          </div>
        );

        return item.url.startsWith("http") ? (
          <a
            href={item.url}
            key={`desktop-${index}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {content}
          </a>
        ) : (
          <Link href={item.url} key={`desktop-${index}`}>
            {content}
          </Link>
        );
      })}
    </Carousel>

    {/* Mobile Carousel */}
    <Carousel {...carouselSettings} className="lg:hidden">
      {bannerItems.map((item, index) => {
        const content = (
          <div className="relative w-full">
            <Image
              className="w-full h-auto"
              alt={item.alt}
              src={item.mobileImage}
              width={900}
              height={900}
              priority={index === 0}
              quality={100}
            />
          </div>
        );

        return item.url.startsWith("http") ? (
          <a
            href={item.url}
            key={`mobile-${index}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {content}
          </a>
        ) : (
          <Link href={item.url} key={`mobile-${index}`}>
            {content}
          </Link>
        );
      })}
    </Carousel>

  </div>
</section>

    </>
  );
}
