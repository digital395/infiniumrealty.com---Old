import Image from "next/image";
import { useCallback, useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

export default function () {
  const [activeG, setActiveG] = useState(2);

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
          Typical Plan
        </button>

        <button
          onClick={() => setActiveG(5)}
          className={`px-6 py-2 text-center border seperator-border-color whitespace-nowrap  ${
            activeG == 5 ? "primary-btn" : ""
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
          Signature Tower
        </button>
        <button
          onClick={() => setActiveG(1)}
          className={`px-6 py-2 text-center border seperator-border-color whitespace-nowrap ${
            activeG == 1 ? "primary-btn" : ""
          }`}
        >
          Executive Tower
        </button>
        {/**  <button
          onClick={() => setActiveG(3)}
          className={`px-6 py-2 text-center border seperator-border-color whitespace-nowrap rounded-r-lg ${
            activeG == 3 ? "primary-btn" : ""
          }`}
        >
          Clubhouse
        </button> */}
      </div>

      <div className={`${activeG == 1 ? "block" : "hidden"}`}>
        <Carousel
          showArrows={true}
          className="w-full px-4 mx-auto relative"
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
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={"/images/projects/altitude/floor-plan/executive-tower/g.jpg"}
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={"/images/projects/altitude/floor-plan/executive-tower/h.jpg"}
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={"/images/projects/altitude/floor-plan/executive-tower/J.jpg"}
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/altitude/floor-plan/executive-tower/klmn.jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={"/images/projects/altitude/floor-plan/executive-tower/p.jpg"}
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/altitude/floor-plan/executive-tower/q1.jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/altitude/floor-plan/executive-tower/q2.jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={"/images/projects/altitude/floor-plan/executive-tower/r.jpg"}
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={"/images/projects/altitude/floor-plan/executive-tower/s.jpg"}
            />
          </div>
          {/**  <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={"/images/projects/altitude/floor-plan/executive-tower/s-north-facing-01.webp"}
            />
          </div>*/}
        </Carousel>
      </div>

      <div className={`${activeG == 2 ? "block" : "hidden"}`}>
        <Carousel
          showArrows={true}
          className="w-full px-4 mx-auto relative"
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
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={"/images/projects/altitude/floor-plan/signature-tower/a.jpg"}
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={"/images/projects/altitude/floor-plan/signature-tower/b.jpg"}
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={"/images/projects/altitude/floor-plan/signature-tower/c.jpg"}
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={"/images/projects/altitude/floor-plan/signature-tower/d.jpg"}
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={"/images/projects/altitude/floor-plan/signature-tower/e.jpg"}
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={"/images/projects/altitude/floor-plan/signature-tower/f.jpg"}
            />
          </div>
          {/**  <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/12-19-FIRST-TERRACE-copy.jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/12-19-GROUND-FLOOR-copy-(1).jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/20-FIRST-TERRACE-copy.jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/20-GROUND-FLOOR-copy.jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/21-FIRST-TERRACE-copy.jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/21-GROUND-FLOOR-copy-(1).jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/22-29-GROUND-FLOOR-copy.jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/22-29-FIRST-TERRACE-copy.jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/30-FIRST-TERRACE-copy.jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/30-GROUND-FLOOR-copy.jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/31-FIRST-TERRACE-copy.jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/31-GROUND-FLOOR-copy.jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/32-38-GROUND-FLOOR-copy.jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/32-38-FIRST-TERRACE-copy.jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/39-FIRST-TERRACE-copy.jpg"
              }
            />
          </div>

          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/39-GROUND-FLOOR-copy.jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/40-FIRST-TERRACE-copy.jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/40-GROUND-FLOOR-copy.jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/41-42-FIRST-TERRACE-copy.jpg"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/lotus-meadows/Villa/41-GROUND-FLOOR-copy.jpg"
              }
            />
          </div> */}
        </Carousel>
      </div>

      <div className={`${activeG == 3 ? "block" : "hidden"}`}>
        <Carousel
          showArrows={true}
          className="w-full px-4 mx-auto relative"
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
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/public/images/projects/altitude/floor-plan/executive-tower/g-1-to-16-east-facing-01.webp"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/altitude/floor-plan/executive-tower/h-to-east-facing-01.webp"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/altitude/floor-plan/executive-tower/j-1-north-facing-01.webp"
              }
            />
          </div>
          <div className="w-full lg:w-2/3 h-[350px] md:h-[600px] bg-white flex justify-center items-center mx-auto">
            <Image
              priority={true}
              className="object-contain rounded-2xl"
              alt="Banner Images"
              fill={true}
              src={
                "/images/projects/altitude/floor-plan/executive-tower/n-1-16-north-facing-01.webp"
              }
            />
          </div>
        </Carousel>
      </div>

      <div className={`${activeG == 4 ? "block" : "hidden"}`}>
        <Carousel
          showArrows={true}
          className="w-full px-4 mx-auto relative"
          autoPlay={false}
          swipeable={true}
          showThumbs={false}
          showIndicators={false}
          renderArrowNext={renderNextArrows}
          renderArrowPrev={renderPrevArrows}
          infiniteLoop={true}
          showStatus={false}
        >
          {/* Slide 2 
          <div className="relative w-full lg:w-2/3 h-[350px] md:h-[600px] mx-auto">
            <Image
              priority
              className="object-contain rounded-2xl"
              alt="Stilt Floor Plan"
              fill
              src="/images/projects/altitude/floor-plan/master-plan/stilt-floor-plan1.webp"
            />
          </div>*/}
          {/* Typical Floor Plan 1 */}
          <div className="relative w-full lg:w-2/3 h-[350px] md:h-[600px] mx-auto">
            <Image
              priority
              className="object-contain rounded-2xl"
              alt="Typical Floor Plan 1"
              fill
              src="/images/projects/altitude/typical-plan/typical-floor-plan-1.webp"
            />
          </div>

          {/* Typical Floor Plan 2 */}
          <div className="relative w-full lg:w-2/3 h-[350px] md:h-[600px] mx-auto">
            <Image
              priority
              className="object-contain rounded-2xl"
              alt="Typical 12th 13th Floor"
              fill
              src="/images/projects/altitude/typical-plan/typical-12th-13thfloor.webp"
            />
          </div>
          {/* Slide 1 
          <div className="relative w-full lg:w-2/3 h-[350px] md:h-[600px] mx-auto">
            <Image
              priority
              className="object-contain rounded-2xl"
              alt="Podium Floor Plan"
              fill
              src="/images/projects/altitude/floor-plan/master-plan/podium-floor-plan1.webp"
            />
          </div>*/}

          {/* Slide 3
          <div className="relative w-full lg:w-2/3 h-[350px] md:h-[600px] mx-auto">
            <Image
              priority
              className="object-contain rounded-2xl"
              alt="Typical Floor Plan"
              fill
              src="/images/projects/altitude/floor-plan/master-plan/typical-floor-plan-12.webp"
            />
          </div> */}

          {/* Slide 4
          <div className="relative w-full lg:w-2/3 h-[350px] md:h-[600px] mx-auto">
            <Image
              priority
              className="object-contain rounded-2xl"
              alt="Typical Floor Plan"
              fill
              src="/images/projects/altitude/floor-plan/master-plan/typical-floor-pla-13.webp"
            />
          </div> */}
        </Carousel>
      </div>
      <div className={`${activeG == 5 ? "block" : "hidden"}`}>
        <Carousel
          showArrows={true}
          className="w-full px-4 mx-auto relative"
          autoPlay={false}
          swipeable={true}
          showThumbs={false}
          showIndicators={false}
          renderArrowNext={renderNextArrows}
          renderArrowPrev={renderPrevArrows}
          infiniteLoop={true}
          showStatus={false}
        >
          {/* Master Plan 1 */}
          <div className="relative w-full lg:w-2/3 h-[350px] md:h-[600px] mx-auto">
            <Image
              priority
              className="object-contain rounded-2xl"
              alt="Stilt Floor Plan"
              fill
              src="/images/projects/altitude/floor-plan/master-plan/stilt-floor-plan1.webp"
            />
          </div>

          {/* Master Plan 2 */}
          <div className="relative w-full lg:w-2/3 h-[350px] md:h-[600px] mx-auto">
            <Image
              priority
              className="object-contain rounded-2xl"
              alt="Podium Floor Plan"
              fill
              src="/images/projects/altitude/floor-plan/master-plan/podium-floor-plan1.webp"
            />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
