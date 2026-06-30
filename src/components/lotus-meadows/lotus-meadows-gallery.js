import { useState } from "react";
import { Carousel } from "react-responsive-carousel";

export default function () {
  const [activeGallery, setActiveGallery] = useState("ext");
const [activeMonth, setActiveMonth] = useState("january");
const [showMonthSelector, setShowMonthSelector] = useState(false);
const handleMonthChange = (e) => {
  const month = e.target.value;

  setActiveMonth(month);
  setActiveGallery(month);
};
  const renderPrevArrows = (onClickHandler, hasPrev, label) => {
    return (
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
    );
  };
  const renderNextArrows = (onClickHandler, hasNext, label) => {
    return (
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
    );
  };

  return (
    <section id="gallery" className="w-full py-14 flex flex-col gap-12">
      <h4 className="subheading w-full text-center">Gallery</h4>
      <div className="flex gap-px max-w-full items-center md:justify-center overflow-x-auto">
        <button
          onClick={() => {
            setActiveGallery("ext");
          }}
          className={`px-6 py-2 text-center border seperator-border-color rounded-l-lg border-r-0 ${
            activeGallery == "ext" ? "primary-btn" : ""
          }`}
        >
          Exterior
        </button>
        <button
          onClick={() => {
            setActiveGallery("ele");
          }}
          className={`px-6 py-2 text-center border seperator-border-color ${
            activeGallery == "ele" ? "primary-btn" : ""
          }`}
        >
          Elevation
        </button>

        <button
          onClick={() => {
            setActiveGallery("am");
          }}
          className={`px-6 py-2 text-center border seperator-border-color rounded-r-lg ${
            activeGallery == "am" ? "primary-btn" : ""
          }`}
        >
          Amenities
        </button>
           <button
          onClick={() => {
          setShowMonthSelector(true);
  setActiveMonth("january");
  setActiveGallery("january");
          }}
          className={`px-6 whitespace-nowrap py-2 text-center border seperator-border-color rounded-r-lg border-l-0 ${
           activeGallery == "january"? "primary-btn" : ""
          }`}
        >
          Actual Site Images
        </button>
        
      </div>
       {/* Conditionally render month selector based on `showMonthSelector` */}
      {showMonthSelector && (
        <div className="flex mb-4 items-center justify-center">
          <label htmlFor="month-select" className="mr-3 font-semibold">
            Select Month:
          </label>
          <select
            id="month-select"
            value={activeMonth}
            onChange={handleMonthChange}
            className="border border-gray-300 rounded-lg px-4 py-2"
          >
           
                  <option value="january">January 2026</option>
                <option value="february">February 2026</option>
                   <option value="march">March 2026</option>
                           <option value="april">April 2026</option>
                            <option value="may26">May 2026</option>
                         <option value="june2026">June 2026</option> 
                           

          </select>
        </div>
      )}

       <div className={`${activeGallery == "january" ? "block" : "hidden"}`}>
        <Carousel
          renderArrowPrev={renderPrevArrows}
          renderArrowNext={renderNextArrows}
          showArrows={true}
          autoPlay={true}
          verticalSwipe="standard"
          swipeable={true}
          preventMovementUntilSwipeScrollTolerance={true}
          swipeScrollTolerance={50}
          showIndicators={false}
          showThumbs={true}
          thumbWidth={200}
          infiniteLoop={true}
          showStatus={false}
          centerMode={false}
          // centerSlidePercentage={windowSize>1023?66:100}
        >
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/construction/jan26/p2.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/construction/jan26/p7.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/construction/jan26/p9.jpg"}
            />
          </div>
        </Carousel>
      </div>
  <div className={`${activeGallery == "february" ? "block" : "hidden"}`}>
        <Carousel
          renderArrowPrev={renderPrevArrows}
          renderArrowNext={renderNextArrows}
          showArrows={true}
          autoPlay={true}
          verticalSwipe="standard"
          swipeable={true}
          preventMovementUntilSwipeScrollTolerance={true}
          swipeScrollTolerance={50}
          showIndicators={false}
          showThumbs={true}
          thumbWidth={200}
          infiniteLoop={true}
          showStatus={false}
          centerMode={false}
          // centerSlidePercentage={windowSize>1023?66:100}
        >
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/construction/feb26/p1.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/construction/feb26/p2.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/construction/feb26/p6.jpg"}
            />
          </div>
        </Carousel>
      </div>
      <div className={`${activeGallery == "march" ? "block" : "hidden"}`}>
        <Carousel
          renderArrowPrev={renderPrevArrows}
          renderArrowNext={renderNextArrows}
          showArrows={true}
          autoPlay={true}
          verticalSwipe="standard"
          swipeable={true}
          preventMovementUntilSwipeScrollTolerance={true}
          swipeScrollTolerance={50}
          showIndicators={false}
          showThumbs={true}
          thumbWidth={200}
          infiniteLoop={true}
          showStatus={false}
          centerMode={false}
          // centerSlidePercentage={windowSize>1023?66:100}
        >
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/construction/mar26/p1.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/construction/mar26/p6.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/construction/mar26/pP8.jpg"}
            />
          </div>
        </Carousel>
      </div>
 <div className={`${activeGallery == "april" ? "block" : "hidden"}`}>
        <Carousel
          renderArrowPrev={renderPrevArrows}
          renderArrowNext={renderNextArrows}
          showArrows={true}
          autoPlay={true}
          verticalSwipe="standard"
          swipeable={true}
          preventMovementUntilSwipeScrollTolerance={true}
          swipeScrollTolerance={50}
          showIndicators={false}
          showThumbs={true}
          thumbWidth={200}
          infiniteLoop={true}
          showStatus={false}
          centerMode={false}
          // centerSlidePercentage={windowSize>1023?66:100}
        >
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/construction/apr26/p1.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/construction/apr26/p3.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/construction/apr26/p8.jpg"}
            />
          </div>
        </Carousel>
      </div>

 <div className={`${activeGallery == "may26" ? "block" : "hidden"}`}>
        <Carousel
          renderArrowPrev={renderPrevArrows}
          renderArrowNext={renderNextArrows}
          showArrows={true}
          autoPlay={true}
          verticalSwipe="standard"
          swipeable={true}
          preventMovementUntilSwipeScrollTolerance={true}
          swipeScrollTolerance={50}
          showIndicators={false}
          showThumbs={true}
          thumbWidth={200}
          infiniteLoop={true}
          showStatus={false}
          centerMode={false}
          // centerSlidePercentage={windowSize>1023?66:100}
        >
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/construction/may26/p2.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/construction/may26/p3.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/construction/may26/p5.jpg"}
            />
          </div>
        </Carousel>
      </div>

       <div className={`${activeGallery == "june2026" ? "block" : "hidden"}`}>
        <Carousel
          renderArrowPrev={renderPrevArrows}
          renderArrowNext={renderNextArrows}
          showArrows={true}
          autoPlay={true}
          verticalSwipe="standard"
          swipeable={true}
          preventMovementUntilSwipeScrollTolerance={true}
          swipeScrollTolerance={50}
          showIndicators={false}
          showThumbs={true}
          thumbWidth={200}
          infiniteLoop={true}
          showStatus={false}
          centerMode={false}
          // centerSlidePercentage={windowSize>1023?66:100}
        >
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/construction/may26/p2.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/construction/may26/p3.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/construction/may26/p5.jpg"}
            />
          </div>
        </Carousel>
      </div>

      <div className={`${activeGallery == "ele" ? "block" : "hidden"}`}>
        <Carousel
          renderArrowPrev={renderPrevArrows}
          renderArrowNext={renderNextArrows}
          showArrows={true}
          autoPlay={true}
          verticalSwipe="standard"
          swipeable={true}
          preventMovementUntilSwipeScrollTolerance={true}
          swipeScrollTolerance={50}
          showIndicators={false}
          showThumbs={true}
          thumbWidth={200}
          infiniteLoop={true}
          showStatus={false}
          centerMode={false}
          // centerSlidePercentage={windowSize>1023?66:100}
        >
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Elevation/1aerial-day.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Aerial View Day
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Elevation/2aerial_dusk.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Aerial View Dusk
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Elevation/3villa-day.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Villa Day View
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Elevation/4villa-dusk.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Villa Dusk View
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Elevation/5villa-dusk.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Villa Dusk View
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Elevation/6villa-dusk.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Villa Dusk View
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={
                "/images/projects/lotus-meadows/Elevation/7apartment-day.jpg"
              }
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Apartment Day View
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={
                "/images/projects/lotus-meadows/Elevation/8apartment-day.jpg"
              }
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Apartment Day View
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={
                "/images/projects/lotus-meadows/Elevation/9apartment-dusk.jpg"
              }
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Apartment Dusk View
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Elevation/10clubhouse.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Clubhouse
            </div>
          </div>
        </Carousel>
      </div>

      <div className={`${activeGallery == "am" ? "block" : "hidden"}`}>
        <Carousel
          renderArrowPrev={renderPrevArrows}
          renderArrowNext={renderNextArrows}
          showArrows={true}
          autoPlay={true}
          verticalSwipe="standard"
          swipeable={true}
          preventMovementUntilSwipeScrollTolerance={true}
          swipeScrollTolerance={50}
          showIndicators={false}
          showThumbs={true}
          thumbWidth={200}
          infiniteLoop={true}
          showStatus={false}
          centerMode={false}
          // centerSlidePercentage={windowSize>1023?66:100}
        >
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Amenities/1av-room.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              AV Room
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={
                "/images/projects/lotus-meadows/Amenities/2multipurpose-hall.jpg"
              }
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Multipurpose Hall
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Amenities/3osr.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              OSR
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Amenities/4gym.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Gym
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Amenities/5yoga-room.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Yoga Room
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Amenities/6outer-gym.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Outer Gym
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Amenities/7indoor-game.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Indoor Game
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Amenities/8chess-zoom.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Chess zoom
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Amenities/9chess.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Chess
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={
                "/images/projects/lotus-meadows/Amenities/10kids-play-area.jpg"
              }
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Kids Play Area
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Amenities/11minisoccer.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Mini Soccer
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Amenities/12party-lawn.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Party Lawn
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Amenities/13party-lawn.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Party Lawn
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={
                "/images/projects/lotus-meadows/Amenities/14multi-play-court.jpg"
              }
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Multi Play Court
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={
                "/images/projects/lotus-meadows/Amenities/15sculpture-court.jpg"
              }
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Sculpture Court
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={
                "/images/projects/lotus-meadows/Amenities/16herbal-garden.jpg"
              }
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Herbal Garden
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={
                "/images/projects/lotus-meadows/Amenities/17seating-area.jpg"
              }
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Seating Area.jpg
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Amenities/18lotus-plaza.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Lotus Plaza
            </div>
          </div>
        </Carousel>
      </div>

      <div className={`${activeGallery == "ext" ? "block" : "hidden"}`}>
        <Carousel
          renderArrowPrev={renderPrevArrows}
          renderArrowNext={renderNextArrows}
          showArrows={true}
          autoPlay={true}
          verticalSwipe="standard"
          swipeable={true}
          preventMovementUntilSwipeScrollTolerance={true}
          swipeScrollTolerance={50}
          showIndicators={false}
          showThumbs={true}
          thumbWidth={200}
          infiniteLoop={true}
          showStatus={false}
          centerMode={false}
          // centerSlidePercentage={windowSize>1023?66:100}
        >
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Exterior/1-entrance.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Entrance
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={
                "/images/projects/lotus-meadows/Exterior/2entry-driveway.jpg"
              }
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Entry Driveway
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={
                "/images/projects/lotus-meadows/Exterior/3-entry-driveway-dusk.jpg "
              }
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Entry Driveway Dusk
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={
                "/images/projects/lotus-meadows/Exterior/4balcony-street-view.jpg"
              }
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Balcony to Street View
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={
                "/images/projects/lotus-meadows/Exterior/5villa-backyard.jpg"
              }
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Villa Backyard
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Exterior/6villa-street.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Villa Street View
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Exterior/7villa-dusk.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Villa Dusk View
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Exterior/8balcony-view.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Balcony view
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={
                "/images/projects/lotus-meadows/Exterior/9water-body-dusk.jpg"
              }
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Water Body Dusk
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/lotus-meadows/Exterior/10water-body.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Water Body
            </div>
          </div>
        </Carousel>
      </div>
    </section>
  );
}
