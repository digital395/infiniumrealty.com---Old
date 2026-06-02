import { useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

export default function SiteGallery() {
  const [activeMonth, setActiveMonth] = useState("jan");

  const renderPrevArrows = (clickHandler) => (
    <button onClick={clickHandler} className="absolute left-0 top-1/2">‹</button>
  );
  const renderNextArrows = (clickHandler) => (
    <button onClick={clickHandler} className="absolute right-0 top-1/2">›</button>
  );

  const images = {
    jan: [
      "/images/jan1.jpg",
      "/images/jan2.jpg",
      "/images/jan3.jpg",
    ],
    feb: [
      "/images/feb1.jpg",
      "/images/feb2.jpg",
      "/images/feb3.jpg",
    ],
    mar: [
      "/images/mar1.jpg",
      "/images/mar2.jpg",
      "/images/mar3.jpg",
    ],
  };

  return (
    <div className="w-full">
      {/* Month Select Dropdown */}
      <div className="flex mb-4 items-center justify-center">
        <label htmlFor="month-select" className="mr-3 font-semibold">Select Month:</label>
        <select
          id="month-select"
          value={activeMonth}
          onChange={(e) => setActiveMonth(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2"
        >
          <option value="jan">January</option>
          <option value="feb">February</option>
          <option value="mar">March</option>
        </select>
      </div>

      {/* Image Carousel */}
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
        {images[activeMonth].map((img, idx) => (
          <div key={idx}>
            <img src={img} alt={`Site image ${idx + 1}`} />
          </div>
        ))}
      </Carousel>
    </div>
  );
}
