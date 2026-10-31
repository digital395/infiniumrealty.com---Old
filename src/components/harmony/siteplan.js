import Image from "next/image";
import { useCallback, useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

export default function () {
  const [activeG, setActiveG] = useState(2);
const villa = [
  "/images/projects/harmony/floorplan/villa/1.webp",
  "/images/projects/harmony/floorplan/villa/2.webp",
  "/images/projects/harmony/floorplan/villa/3.webp",
  "/images/projects/harmony/floorplan/villa/4.webp",
  "/images/projects/harmony/floorplan/villa/5.webp",
  "/images/projects/harmony/floorplan/villa/6.webp",
  "/images/projects/harmony/floorplan/villa/7.webp",
  "/images/projects/harmony/floorplan/villa/8.webp",
  "/images/projects/harmony/floorplan/villa/9.webp",
  "/images/projects/harmony/floorplan/villa/10.webp",
  "/images/projects/harmony/floorplan/villa/11.webp",
  "/images/projects/harmony/floorplan/villa/12.webp",
  "/images/projects/harmony/floorplan/villa/13.webp",
  "/images/projects/harmony/floorplan/villa/14.webp",
  "/images/projects/harmony/floorplan/villa/15.webp",
  "/images/projects/harmony/floorplan/villa/16.webp",
  "/images/projects/harmony/floorplan/villa/17.webp",
  "/images/projects/harmony/floorplan/villa/18.webp",
  "/images/projects/harmony/floorplan/villa/19.webp",
  "/images/projects/harmony/floorplan/villa/20.webp",
  "/images/projects/harmony/floorplan/villa/21.webp",
  "/images/projects/harmony/floorplan/villa/22.webp",
  "/images/projects/harmony/floorplan/villa/23.webp",
  "/images/projects/harmony/floorplan/villa/24.webp",
  "/images/projects/harmony/floorplan/villa/25.webp",
  "/images/projects/harmony/floorplan/villa/26.webp",
];
const apartment = [
  "/images/projects/harmony/floorplan/apartment/1.webp",
  "/images/projects/harmony/floorplan/apartment/2.webp",
  "/images/projects/harmony/floorplan/apartment/3.webp",
  "/images/projects/harmony/floorplan/apartment/4.webp",
  "/images/projects/harmony/floorplan/apartment/5.webp",
 ];
 const master = [
  "/images/projects/harmony/floorplan/master/1.webp",

 ];
  const rowvilla = [
  "/images/projects/harmony/floorplan/rowvilla/1.webp",
  "/images/projects/harmony/floorplan/rowvilla/2.webp",
 ];
  const renderPrevArrows = (onClickHandler, hasPrev, label) => {
    return (
      hasPrev && (
        <button
          type="button"
          onClick={onClickHandler}
          title={label}
          className="vicks z-10 absolute top-[45%] left-0 lg:left-[15%] my-auto p-4 rounded-full w-[50px] h-[50px] primary-btn"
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
      )
    );
  };
  const renderNextArrows = (onClickHandler, hasNext, label) => {
    return (
      hasNext && (
        <button
          type="button"
          onClick={onClickHandler}
          title={label}
          className="vicks z-10 absolute top-[45%] right-0 lg:right-[15%] m-auto p-4 rounded-full w-[50px] h-[50px] primary-btn"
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
      )
    );
  };

  return (
    <section
      id="floor-plans"
      className="site-plan-bg w-full py-14 site-plan-section flex flex-col gap-12"
    >
      <h4 className="subheading text-white">Floor Plans</h4>
      <div className="flex gap-px w-full items-center justify-start lg:justify-center overflow-x-auto text-white/70 px-4">
        <button
          onClick={() => setActiveG(4)}
          className={`px-6 py-2 text-center border seperator-border-color whitespace-nowrap rounded-l-lg ${
            activeG == 4 ? "primary-btn" : ""
          }`}
        >
          Master Plan
        </button>
        <button
          onClick={() => setActiveG(2)}
          className={`px-6 py-2 text-center border seperator-border-color whitespace-nowrap ${
            activeG == 2 ? "primary-btn" : ""
          }`}
        >
          Villa Floor Plan
        </button>
        <button
          onClick={() => setActiveG(1)}
          className={`px-6 py-2 text-center border seperator-border-color whitespace-nowrap ${
            activeG == 1 ? "primary-btn" : ""
          }`}
        >
          Apartment Floor Plan
        </button>
        <button
          onClick={() => setActiveG(3)}
          className={`px-6 py-2 text-center border seperator-border-color whitespace-nowrap rounded-r-lg ${
            activeG == 3 ? "primary-btn" : ""
          }`}
        >
          Row Villa Floor Plan
        </button>
      </div>

      <div className={`${activeG == 1 ? "block" : "hidden"}`}>
        <Carousel
  showArrows={true}
  className="relative mx-auto w-full px-4"
  autoPlay={false}
  verticalSwipe="standard"
  swipeable={true}
  preventMovementUntilSwipeScrollTolerance={true}
  swipeScrollTolerance={50}
  showThumbs={false}
  showIndicators={false}
  renderArrowNext={renderNextArrows}
  renderArrowPrev={renderPrevArrows}
  infiniteLoop={true}
  showStatus={false}
>
  {apartment.map((src, index) => (
    <div
      key={src}
      className="relative mx-auto flex h-[350px] w-full items-center justify-center bg-white lg:w-2/3 md:h-[600px]"
    >
      <Image
        priority={index === 0}
        className="rounded-xl object-contain"
        alt={`Villa Floor Plan ${index + 1}`}
        fill
        sizes="(max-width: 1024px) 100vw, 66vw"
        src={src}
      />
    </div>
  ))}
</Carousel>
       
      </div>

      <div className={`${activeG == 2 ? "block" : "hidden"}`}>
   <Carousel
  showArrows={true}
  className="relative mx-auto w-full px-4"
  autoPlay={false}
  verticalSwipe="standard"
  swipeable={true}
  preventMovementUntilSwipeScrollTolerance={true}
  swipeScrollTolerance={50}
  showThumbs={false}
  showIndicators={false}
  renderArrowNext={renderNextArrows}
  renderArrowPrev={renderPrevArrows}
  infiniteLoop={true}
  showStatus={false}
>
  {villa.map((src, index) => (
    <div
      key={src}
      className="relative mx-auto flex h-[350px] w-full items-center justify-center bg-white lg:w-2/3 md:h-[600px]"
    >
      <Image
        priority={index === 0}
        className="rounded-2xl object-contain"
        alt={`Villa Floor Plan ${index + 1}`}
        fill
        sizes="(max-width: 1024px) 100vw, 66vw"
        src={src}
      />
    </div>
  ))}
</Carousel>
      </div>

      <div className={`${activeG == 3 ? "block" : "hidden"}`}>
   <Carousel
  showArrows={true}
  className="relative mx-auto w-full px-4"
  autoPlay={false}
  verticalSwipe="standard"
  swipeable={true}
  preventMovementUntilSwipeScrollTolerance={true}
  swipeScrollTolerance={50}
  showThumbs={false}
  showIndicators={false}
  renderArrowNext={renderNextArrows}
  renderArrowPrev={renderPrevArrows}
  infiniteLoop={true}
  showStatus={false}
>
  {rowvilla.map((src, index) => (
    <div
      key={src}
      className="relative mx-auto flex h-[350px] w-full items-center justify-center bg-white lg:w-2/3 md:h-[600px]"
    >
      <Image
        priority={index === 0}
        className="rounded-2xl object-contain"
        alt={`Villa Floor Plan ${index + 1}`}
        fill
        sizes="(max-width: 1024px) 100vw, 66vw"
        src={src}
      />
    </div>
  ))}
</Carousel>
      </div>

      <div className={`${activeG == 4 ? "block" : "hidden"}`}>
   <Carousel
  showArrows={true}
  className="relative mx-auto w-full px-4"
  autoPlay={false}
  verticalSwipe="standard"
  swipeable={true}
  preventMovementUntilSwipeScrollTolerance={true}
  swipeScrollTolerance={50}
  showThumbs={false}
  showIndicators={false}
  renderArrowNext={renderNextArrows}
  renderArrowPrev={renderPrevArrows}
  infiniteLoop={true}
  showStatus={false}
>
  {master.map((src, index) => (
    <div
      key={src}
      className="relative mx-auto flex h-[350px] w-full items-center justify-center bg-white lg:w-2/3 md:h-[600px]"
    >
      <Image
        priority={index === 0}
        className="rounded-2xl object-contain"
        alt={`Villa Floor Plan ${index + 1}`}
        fill
        sizes="(max-width: 1024px) 100vw, 66vw"
        src={src}
      />
    </div>
  ))}
</Carousel>
      </div>
    </section>
  );
}
