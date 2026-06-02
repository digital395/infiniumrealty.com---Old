import Image from "next/image";
import { useCallback, useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

const amenities = [
  "Indoor Gym",
  "Multipurpose Hall",
  "Mini Theatre",
  "Indoor Games Room",
  "Aerobics Lounge",
  "Business Centre",
  "Arrival Plaza with Shade Structure",
  "Bus Pickup Zone",
  "KOI Pond",
  "Lotus Leaf Structure",
  "Pedestrian Pathway",
  "Outdoor Gym",
  "Sculpture Court",
  "Kid's Play Area",
  "Outdoor Board Games",
  "Rock Climbing Wall",
  "Herb Garden",
  "Elder's Court",
  "Mini Soccer",
  "Cricket Turf",
  "Badminton Court",
  "Pickle Ball Court",
  "Stage with Feature Wall",
  "Lotus Plaza",
  "Multi-Level Deck",
  "Thematic Garden",
  "Reflexology Path",
  "Stepped Seating",
  "Screen Wall",
  "Floor Games",
  "Party Lawn",
  "BBQ Area",
  "Clubhouse Plaza",
  "Outdoor Dinning Deck",
  "Party Terrace",
  "Mound with Sculpture",
  "Trampoline",
  "EV Charging point",
  "Rest Room for maids and drivers",
  "Rainwater harvesting",
  "Water softening plant",
  "Sewage treatment plant",
  "CCTV surveillance",
  "24x7 security",
  "Intercom",
  "Outdoor landscape",
  "Well defined driveway",
  "App based entry/exit controls",
  "Featured Lighting for Elevation",
  "Power Backup for common areas",
  "Visitors Parking",
  "Laundry Room",
  "Grocery Room",
];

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
        <p className="text-center font-semibold text-xl">50+ Amenities</p>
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
                  src={"/images/projects/lotus-meadows/Amenities/4gym.jpg"}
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
                <div className="caption primary-btn py-2 px-4"> Gym </div>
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
                  src={
                    "/images/projects/lotus-meadows/Amenities/7indoor-game.jpg"
                  }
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
                  Indoor Games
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
                  src={
                    "/images/projects/lotus-meadows/Amenities/10kids-play-area.jpg"
                  }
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
                  Kids Play Area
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
                  src={"/images/projects/lotus-meadows/Amenities/1av-room.jpg"}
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
                <div className="caption primary-btn py-2 px-4">AV Room</div>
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
                  src={
                    "/images/projects/lotus-meadows/Amenities/2multipurpose-hall.jpg"
                  }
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
                  Multipurpose Hall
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
                  src={
                    "/images/projects/lotus-meadows/Amenities/6outer-gym.jpg"
                  }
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
                <div className="caption primary-btn py-2 px-4">Outdoor Gym</div>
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
                  src={
                    "/images/projects/lotus-meadows/Amenities/16herbal-garden.jpg"
                  }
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
                  Herbal Garden{" "}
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
                  src={
                    "/images/projects/lotus-meadows/Amenities/12party-lawn.jpg"
                  }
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
                  Party Lawn{" "}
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
                  src={
                    "/images/projects/lotus-meadows/Amenities/11minisoccer.jpg"
                  }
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
                  Mini Soccer{" "}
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
                  src={
                    "/images/projects/lotus-meadows/Amenities/5yoga-room.jpg"
                  }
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
                <div className="caption primary-btn py-2 px-4"> Yoga Room </div>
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
          </Carousel>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-1 lg:gap-4 items-center justify-center">
            {amenities.slice(0, 26).map((item, index) => (
              <div key={index} className="flex gap-3">
                <span className="text-4xl gold-text">*</span>
                {item}
              </div>
            ))}
            <div className="flex gap-2 justify-start items-start">
              <span className="text-4xl gold-text">*</span>
              <button
                onClick={togglePopup}
                className="w-full md:w-auto bg-[#b48843] py-1 px-2 rounded-sm text-white text-sm md:text-base"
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
                  {amenities.map((item, index) => (
                    <div key={index} className="flex gap-3 items-start">
                      <span className="text-4xl gold-text">*</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
