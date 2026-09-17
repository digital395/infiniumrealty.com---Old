import { useEffect, useState } from "react";
import { Carousel } from "react-responsive-carousel";

export default function () {
  const [activeGallery, setActiveGallery] = useState("ext");
  const [activeMonth, setActiveMonth] = useState("Sept26");
  const [showMonthSelector, setShowMonthSelector] = useState(false);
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
            setActiveGallery("june26");
            setShowMonthSelector(true);
          }}
          className={`px-6 whitespace-nowrap py-2 text-center border seperator-border-color rounded-r-lg border-l-0 ${
            activeGallery == "june26" ? "primary-btn" : ""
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

            <option value="june26">June 2026</option>
            <option value="may26">May 2026</option>
            <option value="april26">April 2026</option>
            <option value="march26">March 2026</option>
            <option value="feb26">February 2026</option>
            <option value="jan26">January 2026</option>
            <option value="dec">December 2025</option>
            <option value="nov">November 2025</option>
            <option value="october">October 2025</option>
            <option value="september">September 2025</option>
            <option value="augest">August 2025</option>
            <option value="july">July 2025</option>
            <option value="june">June 2025</option>
            <option value="may">May 2025</option>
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
              src={"/images/projects/sky-9/Construction/1.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/2.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/3.jpg"}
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
              src={"/images/projects/sky-9/Construction/feb_25/3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/feb_25/4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/feb_25/5.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/feb_25/6.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/feb_25/10.jpg"}
            />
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
              src={"/images/projects/sky-9/Construction/mar_25/1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/mar_25/2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/mar_25/3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/mar_25/4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/mar_25/6.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/mar_25/8.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/mar_25/9.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/mar_25/10.jpg"}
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
              src={"/images/projects/sky-9/Construction/apr_25/1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/apr_25/2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/apr_25/3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/apr_25/4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/apr_25/5.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/apr_25/6.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/apr_25/7.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/apr_25/8.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/apr_25/9.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/apr_25/10.jpg"}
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
              src={"/images/projects/sky-9/Construction/may/Sky 9_1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/may/Sky 9_2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/may/Sky 9_3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/may/Sky 9_4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/may/Sky 9_5.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/may/Sky 9_6.jpg"}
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
              src={"/images/projects/sky-9/Construction/june/S9_1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/june/S9_2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/june/S9_3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/june/S9_4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/june/S9_5.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/june/S9_6.jpg"}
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
              src={"/images/projects/sky-9/Construction/july/S9_1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/july/S9_2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/july/S9_3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/july/S9_4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/july/S9_5.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/july/S9_6.jpg"}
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
              src={"/images/projects/sky-9/Construction/augest/S9_1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/augest/S9_2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/augest/S9_3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/augest/S9_4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/augest/S9_5.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/augest/S9_6.jpg"}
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
              src={"/images/projects/sky-9/Construction/sep/S9_1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/sep/S9_2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/sep/S9_3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/sep/S9_4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/sep/S9_5.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/sep/S9_6.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/sep/S9_7.jpg"}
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
              src={"/images/projects/sky-9/Construction/oct/S9_1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/oct/S9_2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/oct/S9_3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/oct/S9_4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/oct/S9_5.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/oct/S9_6.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/sep/S9_7.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
        </Carousel>
      </div>

 <div className={`${activeGallery == "nov" ? "block" : "hidden"}`}>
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
              src={"/images/projects/sky-9/Construction/nov25/p2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/nov25/p4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/nov25/p6.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
         
        </Carousel>
      </div>

 <div className={`${activeGallery == "dec" ? "block" : "hidden"}`}>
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
              src={"/images/projects/sky-9/Construction/dec25/p2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/dec25/p3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/dec25/p5.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
         
        </Carousel>
      </div>


  <div className={`${activeGallery == "jan26" ? "block" : "hidden"}`}>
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
              src={"/images/projects/sky-9/Construction/jan26/p4.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/jan26/p8.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/jan26/p10.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
         
        </Carousel>
      </div>

       <div className={`${activeGallery == "feb26" ? "block" : "hidden"}`}>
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
              src={"/images/projects/sky-9/Construction/feb26/p1.jpeg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/feb26/p2.jpeg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/feb26/p4.jpeg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
         
        </Carousel>
      </div>

    <div className={`${activeGallery == "march26" ? "block" : "hidden"}`}>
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
              src={"/images/projects/sky-9/Construction/march26/p2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/march26/p3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/march26/p6.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
         
        </Carousel>
      </div>

 <div className={`${activeGallery == "april26" ? "block" : "hidden"}`}>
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
              src={"/images/projects/sky-9/Construction/april26/p2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/april26/p3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/april26/p6.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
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
              src={"/images/projects/sky-9/Construction/may26/p1.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/may26/p2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/may26/p3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
         
        </Carousel>
      </div>
      

       <div className={`${activeGallery == "june26" ? "block" : "hidden"}`}>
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
              src={"/images/projects/sky-9/Construction/june26/p2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>

          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/june26/p3.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              {" "}
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/june26/p6.jpg"}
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
        alt="Sky 9 July 2026 - Image 1"
        src={"/images/projects/sky-9/Construction/jul26/p1.jpeg"}
      />
    </div>

    <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
      <img
        className="object-cover"
        alt="Sky 9 July 2026 - Image 2"
        src={"/images/projects/sky-9/Construction/jul26/p4.jpeg"}
      />
    </div>

    <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
      <img
        className="object-cover"
        alt="Sky 9 July 2026 - Image 3"
        src={"/images/projects/sky-9/Construction/jul26/p5.jpeg"}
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
        alt="Sky 9 August 2026 - Image 1"
        src={"/images/projects/sky-9/Construction/aug26/P2.jpeg"}
      />
    </div>

    <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
      <img
        className="object-cover"
        alt="Sky 9 August 2026 - Image 2"
        src={"/images/projects/sky-9/Construction/aug26/P4.jpeg"}
      />
    </div>

    <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
      <img
        className="object-cover"
        alt="Sky 9 August 2026 - Image 3"
        src={"/images/projects/sky-9/Construction/aug26/P6.jpeg"}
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
        alt="Sky 9 September 2026 - Image 1"
        src={"/images/projects/sky-9/Construction/sep26/P1.jpg"}
      />
    </div>

    <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
      <img
        className="object-cover"
        alt="Sky 9 September 2026 - Image 2"
        src={"/images/projects/sky-9/Construction/sep26/P5.jpg"}
      />
    </div>

    <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
      <img
        className="object-cover"
        alt="Sky 9 September 2026 - Image 3"
        src={"/images/projects/sky-9/Construction/sep26/P8.jpg"}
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
              src={"/images/projects/sky-9/Exterior/Drive-way.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Drive way
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Exterior/Drop-off-Zone.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Drop off Zone
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Exterior/Elder-Plaza.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Elder Plaza
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Exterior/Water feature wall.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Water feature wall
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
              src={"/images/projects/sky-9/Elevation/Aerial-View-Day.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Aerial View Day
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Elevation/Dusk-View.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Dusk View
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Elevation/Elevation-View.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Elevation View
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Elevation/Aerial-View-Night.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Aerial View Night
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Elevation/Elevation-Side-View.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Elevation Side View
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Elevation/Main-Entrance.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Entrance
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Elevation/Street-View.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Street View
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Elevation/Water-Feature-Entry.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Water Feature Entry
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
              src={"/images/projects/sky-9/Amenities/Gym.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Gym
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Amenities/Indoor-Games-Room.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Indoor Games Room
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Amenities/Indoor-Kids-Play-area.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Indoor Kids Play Area
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Amenities/Mini-Theatre.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Mini Theatre
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Amenities/Multipurpose-Hall.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Party Hall
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Amenities/Outdoor-Gym.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Outdoor Gym
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={
                "/images/projects/sky-9/Amenities/Outdoor Kids Play area.jpg "
              }
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Outdoor Kids Play Area
            </div>
          </div>
          {/* <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Amenities/Pool.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Pool
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Amenities/Pool2.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Pool 2
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Amenities/Pool-Deck.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Pool Deck
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Amenities/Pool dusk.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Pool Dusk2
            </div>
          </div> */}
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Amenities/Swimming-Pool.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Swimming pool
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Amenities/Turf.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Turf
            </div>
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Amenities/Yoga.jpg"}
            />
            <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center">
              Yoga Room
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
              src={"/images/projects/sky-9/Construction/1.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/2.jpg"}
            />
          </div>
          <div className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto">
            <img
              className="object-cover"
              alt="Banner Images"
              src={"/images/projects/sky-9/Construction/3.jpg"}
            />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
