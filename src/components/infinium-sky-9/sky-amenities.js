import Image from "next/image";
import { useCallback, useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

export default function () {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showPopup, setShowPopup] = useState(false);

  const togglePopup = () => setShowPopup(!showPopup);

  const next = useCallback(() => {
    setCurrentSlide(currentSlide + 1);
  }, [currentSlide]);

  const prev = useCallback(() => {
    setCurrentSlide(currentSlide - 1);
  }, [currentSlide]);

  return (
    <section id="amenities" className="w-full px-4 py-14">
      <div className="container mx-auto flex flex-col gap-4 md:gap-8 items-center justify-center">
        <h4 className="subheading">Amenities</h4>
        <p className="text-center font-semibold text-xl">35 Amenities</p>
        <div className="max-w-full flex flex-col lg:flex-row gap-8 items-start justify-start">
          <Carousel
            // renderArrowNext={nextArrow}
            // renderArrowPrev={prevArrow}
            className="max-w-full mx-auto lg:w-1/2"
            showArrows={false}
            autoPlay={true}
            verticalSwipe="standard"
            swipeable={true}
            preventMovementUntilSwipeScrollTolerance={true}
            swipeScrollTolerance={50}
            showIndicators={false}
            showThumbs={false}
            infiniteLoop={true}
            showStatus={false}
            selectedItem={currentSlide}
          >
            <div className="">
              <div className="h-[50vh] lg:h-[70vh] relative">
                <Image
                  className="object-cover"
                  alt="Banner Images"
                  src={"/images/projects/sky-9/Amenities/Gym.jpg"}
                  fill
                  priority
                  quality={100}
                />
              </div>
              <div className="flex gap-px mt-2 w-full items-center justify-center">
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-l-full"
                  onClick={prev}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M19.3908 0.562797C18.5971 -0.205344 17.3309 -0.184587 16.5628 0.609159L0.216816 17.5L16.5628 34.3908C17.3309 35.1846 18.5971 35.2053 19.3908 34.4372C20.1846 33.6691 20.2053 32.4029 19.4372 31.6092L5.78318 17.5L19.4372 3.39084C20.2053 2.5971 20.1846 1.33094 19.3908 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
                <div className="caption primary-btn py-2 px-4">
                  {" "}
                  Gym{" "}
                </div>
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-r-full"
                  onClick={next}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0.609159 0.562797C1.4029 -0.205344 2.66906 -0.184587 3.43721 0.609159L19.7832 17.5L3.43721 34.3908C2.66906 35.1846 1.4029 35.2053 0.609159 34.4372C-0.184587 33.6691 -0.205344 32.4029 0.562797 31.6092L14.2168 17.5L0.562797 3.39084C-0.205344 2.5971 -0.184587 1.33094 0.609159 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="">
              <div className="h-[50vh] lg:h-[70vh] relative">
                <Image
                  className="object-cover"
                  alt="Banner Images"
                  src={"/images/projects/sky-9/Amenities/Indoor-Games-Room.jpg"}
                  fill
                  quality={100}
                />
              </div>
              <div className="flex gap-px mt-2 w-full items-center justify-center">
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-l-full"
                  onClick={prev}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M19.3908 0.562797C18.5971 -0.205344 17.3309 -0.184587 16.5628 0.609159L0.216816 17.5L16.5628 34.3908C17.3309 35.1846 18.5971 35.2053 19.3908 34.4372C20.1846 33.6691 20.2053 32.4029 19.4372 31.6092L5.78318 17.5L19.4372 3.39084C20.2053 2.5971 20.1846 1.33094 19.3908 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
                <div className="caption primary-btn py-2 px-4">Indoor Games Room</div>
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-r-full"
                  onClick={next}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0.609159 0.562797C1.4029 -0.205344 2.66906 -0.184587 3.43721 0.609159L19.7832 17.5L3.43721 34.3908C2.66906 35.1846 1.4029 35.2053 0.609159 34.4372C-0.184587 33.6691 -0.205344 32.4029 0.562797 31.6092L14.2168 17.5L0.562797 3.39084C-0.205344 2.5971 -0.184587 1.33094 0.609159 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="">
              <div className="h-[50vh] lg:h-[70vh] relative">
                <Image
                  className="object-cover"
                  alt="Banner Images"
                  src={"/images/projects/sky-9/Amenities/Indoor-Kids-Play-area.jpg"}
                  fill
                  quality={100}
                />
              </div>
              <div className="flex gap-px mt-2 w-full items-center justify-center">
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-l-full"
                  onClick={prev}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M19.3908 0.562797C18.5971 -0.205344 17.3309 -0.184587 16.5628 0.609159L0.216816 17.5L16.5628 34.3908C17.3309 35.1846 18.5971 35.2053 19.3908 34.4372C20.1846 33.6691 20.2053 32.4029 19.4372 31.6092L5.78318 17.5L19.4372 3.39084C20.2053 2.5971 20.1846 1.33094 19.3908 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
                <div className="caption primary-btn py-2 px-4">
                Indoor Kids Play Area
                </div>
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-r-full"
                  onClick={next}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0.609159 0.562797C1.4029 -0.205344 2.66906 -0.184587 3.43721 0.609159L19.7832 17.5L3.43721 34.3908C2.66906 35.1846 1.4029 35.2053 0.609159 34.4372C-0.184587 33.6691 -0.205344 32.4029 0.562797 31.6092L14.2168 17.5L0.562797 3.39084C-0.205344 2.5971 -0.184587 1.33094 0.609159 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="">
              <div className="h-[50vh] lg:h-[70vh] relative">
                <Image
                  className="object-cover"
                  alt="Banner Images"
                  src={"/images/projects/sky-9/Amenities/Mini-Theatre.jpg"}
                  fill
                  quality={100}
                />
              </div>
              <div className="flex gap-px mt-2 w-full items-center justify-center">
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-l-full"
                  onClick={prev}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M19.3908 0.562797C18.5971 -0.205344 17.3309 -0.184587 16.5628 0.609159L0.216816 17.5L16.5628 34.3908C17.3309 35.1846 18.5971 35.2053 19.3908 34.4372C20.1846 33.6691 20.2053 32.4029 19.4372 31.6092L5.78318 17.5L19.4372 3.39084C20.2053 2.5971 20.1846 1.33094 19.3908 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
                <div className="caption primary-btn py-2 px-4">
                Mini Theatre
                </div>
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-r-full"
                  onClick={next}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0.609159 0.562797C1.4029 -0.205344 2.66906 -0.184587 3.43721 0.609159L19.7832 17.5L3.43721 34.3908C2.66906 35.1846 1.4029 35.2053 0.609159 34.4372C-0.184587 33.6691 -0.205344 32.4029 0.562797 31.6092L14.2168 17.5L0.562797 3.39084C-0.205344 2.5971 -0.184587 1.33094 0.609159 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="">
              <div className="h-[50vh] lg:h-[70vh] relative">
                <Image
                  className="object-cover"
                  alt="Banner Images"
                  src={"/images/projects/sky-9/Amenities/Multipurpose-Hall.jpg"}
                  fill
                  quality={100}
                />
              </div>
              <div className="flex gap-px mt-2 w-full items-center justify-center">
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-l-full"
                  onClick={prev}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M19.3908 0.562797C18.5971 -0.205344 17.3309 -0.184587 16.5628 0.609159L0.216816 17.5L16.5628 34.3908C17.3309 35.1846 18.5971 35.2053 19.3908 34.4372C20.1846 33.6691 20.2053 32.4029 19.4372 31.6092L5.78318 17.5L19.4372 3.39084C20.2053 2.5971 20.1846 1.33094 19.3908 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
                <div className="caption primary-btn py-2 px-4">Party Hall</div>
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-r-full"
                  onClick={next}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0.609159 0.562797C1.4029 -0.205344 2.66906 -0.184587 3.43721 0.609159L19.7832 17.5L3.43721 34.3908C2.66906 35.1846 1.4029 35.2053 0.609159 34.4372C-0.184587 33.6691 -0.205344 32.4029 0.562797 31.6092L14.2168 17.5L0.562797 3.39084C-0.205344 2.5971 -0.184587 1.33094 0.609159 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="">
              <div className="h-[50vh] lg:h-[70vh] relative">
                <Image
                  className="object-cover"
                  alt="Banner Images"
                  src={"/images/projects/sky-9/Amenities/Outdoor-Gym.jpg"}
                  fill
                  quality={100}
                />
              </div>
              <div className="flex gap-px mt-2 w-full items-center justify-center">
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-l-full"
                  onClick={prev}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M19.3908 0.562797C18.5971 -0.205344 17.3309 -0.184587 16.5628 0.609159L0.216816 17.5L16.5628 34.3908C17.3309 35.1846 18.5971 35.2053 19.3908 34.4372C20.1846 33.6691 20.2053 32.4029 19.4372 31.6092L5.78318 17.5L19.4372 3.39084C20.2053 2.5971 20.1846 1.33094 19.3908 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
                <div className="caption primary-btn py-2 px-4"> Outdoor Gym </div>
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-r-full"
                  onClick={next}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0.609159 0.562797C1.4029 -0.205344 2.66906 -0.184587 3.43721 0.609159L19.7832 17.5L3.43721 34.3908C2.66906 35.1846 1.4029 35.2053 0.609159 34.4372C-0.184587 33.6691 -0.205344 32.4029 0.562797 31.6092L14.2168 17.5L0.562797 3.39084C-0.205344 2.5971 -0.184587 1.33094 0.609159 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="">
              <div className="h-[50vh] lg:h-[70vh] relative">
                <Image
                  className="object-cover"
                  alt="Banner Images"
                  src={"/images/projects/sky-9/Amenities/Outdoor Kids Play area.jpg"}
                  fill
                  quality={100}
                />
              </div>
              <div className="flex gap-px mt-2 w-full items-center justify-center">
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-l-full"
                  onClick={prev}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M19.3908 0.562797C18.5971 -0.205344 17.3309 -0.184587 16.5628 0.609159L0.216816 17.5L16.5628 34.3908C17.3309 35.1846 18.5971 35.2053 19.3908 34.4372C20.1846 33.6691 20.2053 32.4029 19.4372 31.6092L5.78318 17.5L19.4372 3.39084C20.2053 2.5971 20.1846 1.33094 19.3908 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
                <div className="caption primary-btn py-2 px-4">
                  {" "}
                  Outdoor Kids Play Area{" "}
                </div>
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-r-full"
                  onClick={next}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0.609159 0.562797C1.4029 -0.205344 2.66906 -0.184587 3.43721 0.609159L19.7832 17.5L3.43721 34.3908C2.66906 35.1846 1.4029 35.2053 0.609159 34.4372C-0.184587 33.6691 -0.205344 32.4029 0.562797 31.6092L14.2168 17.5L0.562797 3.39084C-0.205344 2.5971 -0.184587 1.33094 0.609159 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* <div className="">
              <div className="h-[50vh] lg:h-[70vh] relative">
                <Image
                  className="object-cover"
                  alt="Banner Images"
                  src={"/images/projects/sky-9/Amenities/Pool.jpg"}
                  fill
                  quality={100}
                />
              </div>
              <div className="flex gap-px mt-2 w-full items-center justify-center">
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-l-full"
                  onClick={prev}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M19.3908 0.562797C18.5971 -0.205344 17.3309 -0.184587 16.5628 0.609159L0.216816 17.5L16.5628 34.3908C17.3309 35.1846 18.5971 35.2053 19.3908 34.4372C20.1846 33.6691 20.2053 32.4029 19.4372 31.6092L5.78318 17.5L19.4372 3.39084C20.2053 2.5971 20.1846 1.33094 19.3908 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
                <div className="caption primary-btn py-2 px-4">
                  {" "}
                  Pool{" "}
                </div>
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-r-full"
                  onClick={next}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0.609159 0.562797C1.4029 -0.205344 2.66906 -0.184587 3.43721 0.609159L19.7832 17.5L3.43721 34.3908C2.66906 35.1846 1.4029 35.2053 0.609159 34.4372C-0.184587 33.6691 -0.205344 32.4029 0.562797 31.6092L14.2168 17.5L0.562797 3.39084C-0.205344 2.5971 -0.184587 1.33094 0.609159 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="">
              <div className="h-[50vh] lg:h-[70vh] relative">
                <Image
                  className="object-cover"
                  alt="Banner Images"
                  src={"/images/projects/sky-9/Amenities/Pool2.jpg"}
                  fill
                  quality={100}
                />
              </div>
              <div className="flex gap-px mt-2 w-full items-center justify-center">
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-l-full"
                  onClick={prev}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M19.3908 0.562797C18.5971 -0.205344 17.3309 -0.184587 16.5628 0.609159L0.216816 17.5L16.5628 34.3908C17.3309 35.1846 18.5971 35.2053 19.3908 34.4372C20.1846 33.6691 20.2053 32.4029 19.4372 31.6092L5.78318 17.5L19.4372 3.39084C20.2053 2.5971 20.1846 1.33094 19.3908 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
                <div className="caption primary-btn py-2 px-4">
                  {" "}
                  Pool 2{" "}
                </div>
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-r-full"
                  onClick={next}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0.609159 0.562797C1.4029 -0.205344 2.66906 -0.184587 3.43721 0.609159L19.7832 17.5L3.43721 34.3908C2.66906 35.1846 1.4029 35.2053 0.609159 34.4372C-0.184587 33.6691 -0.205344 32.4029 0.562797 31.6092L14.2168 17.5L0.562797 3.39084C-0.205344 2.5971 -0.184587 1.33094 0.609159 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="">
              <div className="h-[50vh] lg:h-[70vh] relative">
                <Image
                  className="object-cover"
                  alt="Banner Images"
                  src={"/images/projects/sky-9/Amenities/Pool-Deck.jpg"}
                  fill
                  quality={100}
                />
              </div>
              <div className="flex gap-px mt-2 w-full items-center justify-center">
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-l-full"
                  onClick={prev}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M19.3908 0.562797C18.5971 -0.205344 17.3309 -0.184587 16.5628 0.609159L0.216816 17.5L16.5628 34.3908C17.3309 35.1846 18.5971 35.2053 19.3908 34.4372C20.1846 33.6691 20.2053 32.4029 19.4372 31.6092L5.78318 17.5L19.4372 3.39084C20.2053 2.5971 20.1846 1.33094 19.3908 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
                <div className="caption primary-btn py-2 px-4">
                  {" "}
                  Pool Deck{" "}
                </div>
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-r-full"
                  onClick={next}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0.609159 0.562797C1.4029 -0.205344 2.66906 -0.184587 3.43721 0.609159L19.7832 17.5L3.43721 34.3908C2.66906 35.1846 1.4029 35.2053 0.609159 34.4372C-0.184587 33.6691 -0.205344 32.4029 0.562797 31.6092L14.2168 17.5L0.562797 3.39084C-0.205344 2.5971 -0.184587 1.33094 0.609159 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="">
              <div className="h-[50vh] lg:h-[70vh] relative">
                <Image
                  className="object-cover"
                  alt="Banner Images"
                  src={"/images/projects/sky-9/Amenities/Pool dusk.jpg"}
                  fill
                  quality={100}
                />
              </div>
              <div className="flex gap-px mt-2 w-full items-center justify-center">
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-l-full"
                  onClick={prev}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M19.3908 0.562797C18.5971 -0.205344 17.3309 -0.184587 16.5628 0.609159L0.216816 17.5L16.5628 34.3908C17.3309 35.1846 18.5971 35.2053 19.3908 34.4372C20.1846 33.6691 20.2053 32.4029 19.4372 31.6092L5.78318 17.5L19.4372 3.39084C20.2053 2.5971 20.1846 1.33094 19.3908 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
                <div className="caption primary-btn py-2 px-4">Pool Dusk</div>
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-r-full"
                  onClick={next}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0.609159 0.562797C1.4029 -0.205344 2.66906 -0.184587 3.43721 0.609159L19.7832 17.5L3.43721 34.3908C2.66906 35.1846 1.4029 35.2053 0.609159 34.4372C-0.184587 33.6691 -0.205344 32.4029 0.562797 31.6092L14.2168 17.5L0.562797 3.39084C-0.205344 2.5971 -0.184587 1.33094 0.609159 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
              </div>
            </div> */}

            <div className="">
              <div className="h-[50vh] lg:h-[70vh] relative">
                <Image
                  className="object-cover"
                  alt="Banner Images"
                  src={"/images/projects/sky-9/Amenities/Swimming-Pool.jpg"}
                  fill
                  quality={100}
                />
              </div>
              <div className="flex gap-px mt-2 w-full items-center justify-center">
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-l-full"
                  onClick={prev}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M19.3908 0.562797C18.5971 -0.205344 17.3309 -0.184587 16.5628 0.609159L0.216816 17.5L16.5628 34.3908C17.3309 35.1846 18.5971 35.2053 19.3908 34.4372C20.1846 33.6691 20.2053 32.4029 19.4372 31.6092L5.78318 17.5L19.4372 3.39084C20.2053 2.5971 20.1846 1.33094 19.3908 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
                <div className="caption primary-btn py-2 px-4">
                  {" "}
                  Swimming pool{" "}
                </div>
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-r-full"
                  onClick={next}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0.609159 0.562797C1.4029 -0.205344 2.66906 -0.184587 3.43721 0.609159L19.7832 17.5L3.43721 34.3908C2.66906 35.1846 1.4029 35.2053 0.609159 34.4372C-0.184587 33.6691 -0.205344 32.4029 0.562797 31.6092L14.2168 17.5L0.562797 3.39084C-0.205344 2.5971 -0.184587 1.33094 0.609159 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="">
              <div className="h-[50vh] lg:h-[70vh] relative">
                <Image
                  className="object-cover"
                  alt="Banner Images"
                  src={"/images/projects/sky-9/Amenities/Turf.jpg"}
                  fill
                  quality={100}
                />
              </div>
              <div className="flex gap-px mt-2 w-full items-center justify-center">
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-l-full"
                  onClick={prev}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M19.3908 0.562797C18.5971 -0.205344 17.3309 -0.184587 16.5628 0.609159L0.216816 17.5L16.5628 34.3908C17.3309 35.1846 18.5971 35.2053 19.3908 34.4372C20.1846 33.6691 20.2053 32.4029 19.4372 31.6092L5.78318 17.5L19.4372 3.39084C20.2053 2.5971 20.1846 1.33094 19.3908 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
                <div className="caption primary-btn py-2 px-4">
                  {" "}
                  Turf{" "}
                </div>
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-r-full"
                  onClick={next}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0.609159 0.562797C1.4029 -0.205344 2.66906 -0.184587 3.43721 0.609159L19.7832 17.5L3.43721 34.3908C2.66906 35.1846 1.4029 35.2053 0.609159 34.4372C-0.184587 33.6691 -0.205344 32.4029 0.562797 31.6092L14.2168 17.5L0.562797 3.39084C-0.205344 2.5971 -0.184587 1.33094 0.609159 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="">
              <div className="h-[50vh] lg:h-[70vh] relative">
                <Image
                  className="object-cover"
                  alt="Banner Images"
                  src={"/images/projects/sky-9/Amenities/Yoga.jpg"}
                  fill
                  quality={100}
                />
              </div>
              <div className="flex gap-px mt-2 w-full items-center justify-center">
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-l-full"
                  onClick={prev}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M19.3908 0.562797C18.5971 -0.205344 17.3309 -0.184587 16.5628 0.609159L0.216816 17.5L16.5628 34.3908C17.3309 35.1846 18.5971 35.2053 19.3908 34.4372C20.1846 33.6691 20.2053 32.4029 19.4372 31.6092L5.78318 17.5L19.4372 3.39084C20.2053 2.5971 20.1846 1.33094 19.3908 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
                <div className="caption primary-btn py-2 px-4">
                  {" "}
                  Yoga Room{" "}
                </div>
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-r-full"
                  onClick={next}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0.609159 0.562797C1.4029 -0.205344 2.66906 -0.184587 3.43721 0.609159L19.7832 17.5L3.43721 34.3908C2.66906 35.1846 1.4029 35.2053 0.609159 34.4372C-0.184587 33.6691 -0.205344 32.4029 0.562797 31.6092L14.2168 17.5L0.562797 3.39084C-0.205344 2.5971 -0.184587 1.33094 0.609159 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* <div className="">
              <div className="h-[50vh] lg:h-[70vh] relative">
                <Image
                  className="object-cover"
                  alt="Banner Images"
                  src={"/images/projects/crimson/Vehicle-Free-Podium.jpg"}
                  fill
                  quality={100}
                />
              </div>
              <div className="flex gap-px mt-2 w-full items-center justify-center">
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-l-full"
                  onClick={prev}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M19.3908 0.562797C18.5971 -0.205344 17.3309 -0.184587 16.5628 0.609159L0.216816 17.5L16.5628 34.3908C17.3309 35.1846 18.5971 35.2053 19.3908 34.4372C20.1846 33.6691 20.2053 32.4029 19.4372 31.6092L5.78318 17.5L19.4372 3.39084C20.2053 2.5971 20.1846 1.33094 19.3908 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
                <div className="caption primary-btn py-2 px-4">
                  {" "}
                  Vehicle Free Podium{" "}
                </div>
                <button
                  className="left-arrow primary-btn py-3 px-4 rounded-r-full"
                  onClick={next}
                >
                  <svg
                    width="20"
                    height="35"
                    className="w-4 h-4"
                    viewBox="0 0 20 35"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0.609159 0.562797C1.4029 -0.205344 2.66906 -0.184587 3.43721 0.609159L19.7832 17.5L3.43721 34.3908C2.66906 35.1846 1.4029 35.2053 0.609159 34.4372C-0.184587 33.6691 -0.205344 32.4029 0.562797 31.6092L14.2168 17.5L0.562797 3.39084C-0.205344 2.5971 -0.184587 1.33094 0.609159 0.562797Z"
                      fill="white"
                    />
                  </svg>
                </button>
              </div>
            </div> */}

            
          </Carousel>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-1 lg:gap-4 items-center justify-center">
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Swimming Pool
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Kids Pool
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Indoor Gym
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Indoor Games Room
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Indoor Kids Play Area
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Mini Theatre
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Party Hall
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Yoga Room
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Aerobics Room
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Business Centre
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Grocery Store
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Ironing Space
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              School Bus Bay
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Walking & Jogging Track
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Turf (Football / Cricket)
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Badminton Court
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Elders Plaza
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Rock Climbing Wall
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Outdoor Children's Play Area
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Trampoline
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Entry Plaza with Seater
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Water Feature Wall
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Outdoor Gym
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Restroom for Househelp and Drivers
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Rainwater Harvesting
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Sewage Treatment Plant
            </div>
            <div className="flex gap-3">
              <span className="text-4xl gold-text">*</span>
              Water Softening Plant
            </div>
            <div className="flex gap-2 justify-start items-start">
              <span className="text-4xl gold-text">*</span>
              <button
                onClick={togglePopup}
                className="w-full md:w-auto bg-[#b48843] py-1 px-2 rounded-sm text-white text-sm md:text-base "
              >
                And Many More
              </button>
            </div>
          </div>
          {showPopup && (
            <div className="fixed inset-0 bg-primary bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-gray-100 px-8 pb-8 relative rounded-lg max-w-6xl max-h-[80vh] overflow-y-scroll">
                <div className="sticky top-0">
                  <button
                    onClick={togglePopup}
                    className="bg-[#b48843] absolute text-black px-4 py-2 rounded-lg hover:bg-opacity-90 top-2 right-2 transition-colors duration-300"
                  >
                    X
                  </button>
                  <h2 className="bg-gray-100 text-3xl text-[#b48843] md:flex md:justify-center md:items-center font-bold mb-6 py-2">
                    Amenities
                  </h2>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-1 lg:gap-4 items-center justify-center">
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Swimming Pool
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Kids Pool
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Indoor Gym
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Indoor Games Room
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Indoor Kids Play Area
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Mini Theatre
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Party Hall
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Yoga Room
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Aerobics Room
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Business Centre
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Grocery Store
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Ironing Space
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    School Bus Bay
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Walking & Jogging Track
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Turf (Football / Cricket)
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Badminton Court
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Elders Plaza
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Rock Climbing Wall
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Outdoor Children's Play Area
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Trampoline
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Entry Plaza with Seater
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Water Feature Wall
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Outdoor Gym
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Restroom for Househelp and Drivers
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Rainwater Harvesting
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Sewage Treatment Plant
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Water Softening Plant
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    CCTV Surveillance
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    24x7 Security
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Intercom
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Outdoor Landscape
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Well-defined Driveway
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    App-based Entry/Exit Controls
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Featured Lighting for Elevation
                  </div>
                  <div className="flex gap-3">
                    <span className="text-4xl gold-text">*</span>
                    Power Backup for all Homes
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
