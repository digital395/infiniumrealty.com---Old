import { useEffect, useState } from "react";
import { Carousel } from "react-responsive-carousel";

export default function () {
  const [activeGallery, setActiveGallery] = useState("ext");
const [showMonthSelector, setShowMonthSelector] = useState(false);
const [activeMonth, setActiveMonth] = useState("Sept2026");
  // const [windowSize,setWindowSize] = useState(1280);
  // useEffect(()=>{
  //     setWindowSize(window.innerWidth)
  // },[windowSize])

  const handleMonthChange = (e) => {
    console.log(e.target.value);
    const curmonth = e.target.value;
    console.log(curmonth);
    setActiveMonth(e.target.value); // Update selected month
    setActiveGallery(curmonth); // Switch gallery to "month" mode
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
            setActiveGallery("ele");
          }}
          className={`px-6 py-2 text-center border seperator-border-color rounded-l-lg border-r-0 ${
            activeGallery == "ele" ? "primary-btn" : ""
          }`}
        >
          Elevation
        </button>
        <button
          onClick={() => {
            setActiveGallery("ext");
            setShowMonthSelector(false);
          }}
          className={`px-6 py-2 text-center border seperator-border-color border-r-0 ${
            activeGallery == "ext" ? "primary-btn" : ""
          }`}
        >
          Exterior
        </button>
        {/* <button
          onClick={() => {
            setActiveGallery("int");
            setShowMonthSelector(false)
          }}
          className={`px-6 py-2 text-center border seperator-border-color ${
            activeGallery == "int" ? "primary-btn" : ""
          }`}
        >
          Interior
        </button> */}
        <button
          onClick={() => {
            setActiveGallery("am");
            setShowMonthSelector(false);
          }}
          className={`px-6 py-2 text-center border seperator-border-color  ${
            activeGallery == "am" ? "primary-btn" : ""
          }`}
        >
          Amenities
        </button>

        <button
          onClick={() => {
            setActiveGallery("june2026");
            setShowMonthSelector(true);
          }}
          className={`px-6 whitespace-nowrap py-2 text-center border seperator-border-color rounded-r-lg border-l-0 ${
            activeGallery == "june2026" ? "primary-btn" : ""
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
<option value="sep26">September 2026</option>
<option value="aug26">August 2026</option>
            <option value="jul26">July 2026</option>
             <option value="june2026">June 2026</option>
             <option value="may26">May 2026</option>
             <option value="april">April 2026</option>
             <option value="march">March 2026</option>
             <option value="february">February 2026</option>
             <option value="january">January 2026</option>
             <option value="december">December 2025</option>
             <option value="november">November 2025</option>
             <option value="october">October 2025</option>
             <option value="september">September 2025</option>
             <option value="augest">August 2025</option>
             <option value="july">July 2025</option>
             <option value="june">June 2025</option>
             <option value="may"> May 2025</option>
             <option value="apr">April 2025</option>
             <option value="mar">March 2025</option>
             <option value="feb">February 2025</option>
             <option value="jan">January 2025</option>         
          </select>
        </div>
      )}

      <div className={`${activeGallery == "jan" ? "block" : "hidden"}`}>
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
              src={"/images/projects/crimson/Construction/1.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/2.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/3.jpg"}
            />
          </div>
        </Carousel>
      </div>

      <div className={`${activeGallery == "feb" ? "block" : "hidden"}`}>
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
              src={"/images/projects/crimson/Construction/mar_25/1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/mar_25/2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/mar_25/3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/mar_25/4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/mar_25/5.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/mar_25/6.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/mar_25/7.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/mar_25/8.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/mar_25/9.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
        </Carousel>
      </div>

      <div className={`${activeGallery == "mar" ? "block" : "hidden"}`}>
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
              src={"/images/projects/crimson/Construction/mar_25/1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/mar_25/2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/mar_25/3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/mar_25/4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/mar_25/5.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/mar_25/6.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/mar_25/7.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/mar_25/9.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
        </Carousel>
      </div>

      <div className={`${activeGallery == "apr" ? "block" : "hidden"}`}>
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
              src={"/images/projects/crimson/Construction/apr_25/1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/apr_25/2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/apr_25/3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/apr_25/4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/apr_25/5.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/apr_25/6.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/apr_25/7.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/apr_25/8.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/apr_25/9.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/apr_25/10.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
        </Carousel>
      </div>
      <div className={`${activeGallery == "may" ? "block" : "hidden"}`}>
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
              src={"/images/projects/crimson/Construction/may/CC_1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/may/CC_2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/may/CC_3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/may/CC_4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/may/CC_5.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/may/CC_6.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
        </Carousel>
      </div>
      <div className={`${activeGallery == "june" ? "block" : "hidden"}`}>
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
              src={"/images/projects/crimson/Construction/june/CC_1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/june/CC_2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/june/CC_3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/june/CC_4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/june/CC_5.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/june/CC_6.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
        </Carousel>
      </div>
      <div className={`${activeGallery == "july" ? "block" : "hidden"}`}>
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
              src={"/images/projects/crimson/Construction/july/CC_1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/july/CC_2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/july/CC_3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/july/CC_4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/july/CC_5.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/july/CC_6.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
        </Carousel>
      </div>
      <div className={`${activeGallery == "augest" ? "block" : "hidden"}`}>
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
              src={"/images/projects/crimson/Construction/augest/CC_1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/augest/CC_2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/augest/CC_3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/augest/CC_4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
        </Carousel>
      </div>
      <div className={`${activeGallery == "september" ? "block" : "hidden"}`}>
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
              src={"/images/projects/crimson/Construction/september/CC_1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/september/CC_2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/september/CC_3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/september/CC_4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/september/CC_5.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/september/CC_6.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
        </Carousel>
      </div>
      <div className={`${activeGallery == "october" ? "block" : "hidden"}`}>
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
              src={"/images/projects/crimson/Construction/oct/CC_1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/oct/CC_2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/oct/CC_3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/oct/CC_4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/oct/CC_5.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/oct/CC_6.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
        </Carousel>
      </div>
        <div className={`${activeGallery == "november" ? "block" : "hidden"}`}>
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
              src={"/images/projects/crimson/Construction/nov25/p1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/nov25/p4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/nov25/p8.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
         
        </Carousel>
      </div>
        <div className={`${activeGallery == "december" ? "block" : "hidden"}`}>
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
              src={"/images/projects/crimson/Construction/dec25/p2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/dec25/p6.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/dec25/p8.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
         
        </Carousel>
      </div>
       <div className={`${activeGallery =="january" ? "block" : "hidden"}`}>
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
              src={"/images/projects/crimson/Construction/jan26/p3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/jan26/p5.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/jan26/p6.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
         
        </Carousel>
      </div>
        <div className={`${activeGallery =="february" ? "block" : "hidden"}`}>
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
              src={"/images/projects/crimson/Construction/feb26/p2.jpeg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/feb26/p4.jpeg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/feb26/p6.jpeg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
         
        </Carousel>
      </div>
       <div className={`${activeGallery =="march" ? "block" : "hidden"}`}>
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
              src={"/images/projects/crimson/Construction/mar26/p1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/mar26/p2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/mar26/p3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
         
        </Carousel>
      </div>
         <div className={`${activeGallery =="april" ? "block" : "hidden"}`}>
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
              src={"/images/projects/crimson/Construction/apr26/p1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/apr26/p4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/apr26/p6.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
         
        </Carousel>
      </div>
      <div className={`${activeGallery =="may26" ? "block" : "hidden"}`}>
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
              src={"/images/projects/crimson/Construction/may26/p2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/may26/p3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/may26/p4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
         
        </Carousel>
      </div>
        <div className={`${activeGallery =="june2026" ? "block" : "hidden"}`}>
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
              src={"/images/projects/crimson/Construction/jun26/p1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/jun26/p3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/jun26/p5.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
         
        </Carousel>
      </div>
    

{/* =========================
    JULY 2026
========================= */}

<div className={`${activeGallery == "jul26" ? "block" : "hidden"}`}>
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
  >
    <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
      <img
        className="object-cover"
        alt="Crimson July 2026 - P1"
        src={"/images/projects/crimson/Construction/jul26/P1.jpeg"}
      />
    </div>

    <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
      <img
        className="object-cover"
        alt="Crimson July 2026 - P3"
        src={"/images/projects/crimson/Construction/jul26/P3.jpeg"}
      />
    </div>

    <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
      <img
        className="object-cover"
        alt="Crimson July 2026 - P4"
        src={"/images/projects/crimson/Construction/jul26/P4.jpeg"}
      />
    </div>
  </Carousel>
</div>
{/* =========================
    AUGUST 2026
========================= */}

<div className={`${activeGallery == "aug26" ? "block" : "hidden"}`}>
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
  >
    <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
      <img
        className="object-cover"
        alt="Crimson August 2026 - P1"
        src={"/images/projects/crimson/Construction/aug26/P1.jpeg"}
      />
    </div>

    <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
      <img
        className="object-cover"
        alt="Crimson August 2026 - P2"
        src={"/images/projects/crimson/Construction/aug26/P2.jpeg"}
      />
    </div>

    <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
      <img
        className="object-cover"
        alt="Crimson August 2026 - P3"
        src={"/images/projects/crimson/Construction/aug26/P3.jpeg"}
      />
    </div>
  </Carousel>
</div>
{/* =========================
    SEPTEMBER 2026
========================= */}

<div className={`${activeGallery == "sep26" ? "block" : "hidden"}`}>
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
  >
    <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
      <img
        className="object-cover"
        alt="Crimson September 2026 - P1"
        src={"/images/projects/crimson/Construction/sep26/P1.jpeg"}
      />
    </div>

    <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
      <img
        className="object-cover"
        alt="Crimson September 2026 - P3"
        src={"/images/projects/crimson/Construction/sep26/P3.jpg"}
      />
    </div>

    <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
      <img
        className="object-cover"
        alt="Crimson September 2026 - P5"
        src={"/images/projects/crimson/Construction/sep26/P5.jpg"}
      />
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
              src={"/images/projects/crimson/Exterior/Balcony-View.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
              Balcony View
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Exterior/Balcony-View2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Balcony View 2
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Exterior/Block-Lobby1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Block Lobby 1
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Exterior/Block-Lobby2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Block Lobby 2
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Exterior/Clubhouse-Terrace.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Clubhouse Terrace
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Exterior/Vehicle-Free-Podium.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Vehicle Free Podium
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Exterior/Vehicle-Free-Podium2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Vehicle Free Podium 2
            </div>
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
              src={"/images/projects/crimson/Elevation/Aerial-View-Day.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Aerial View Day
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Elevation/Aerial-View-Dusk.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
              Aerial View Dusk
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Elevation/Elevation.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Elevation
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Elevation/Clubhouse.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Clubhouse
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Elevation/Elevation-2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Elevation 2
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Elevation/Entrance.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Entrance
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Elevation/Podium-View.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Podium View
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
              src={"/images/projects/crimson/Clubhouse.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Clubhouse{" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Multipurpose-Hall.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
              Party Hall
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Indoor-Games.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
              Games room
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Gym.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
              Gym
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Party-Dining.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
              Party Dining
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Childrens-Play-Area.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Children's Play Area
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Multipurpose-court.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Turf
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Vehicle-Free-Podium.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Vehicle Free Podium
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Informal-Seating.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Informal Seating
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Party-Lawn.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Party Lawn
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Amenities-Top-View.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Amenities Top View
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Theatre-Room.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              AV Room
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Swimming-Pool.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Swimming Pool
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Badminton-Court.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Badminton-Court
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Dining-Deck.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Dining Deck
            </div>
          </div>
        </Carousel>
      </div>
      <div className={`${activeGallery == "site" ? "block" : "hidden"}`}>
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
              src={"/images/projects/crimson/Construction/1.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/2.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/crimson/Construction/3.jpg"}
            />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
