import { useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

export default function GallerySection() {
  const [activeGallery, setActiveGallery] = useState("ext");
const [activeMonth, setActiveMonth] = useState("january");
const [showMonthSelector, setShowMonthSelector] = useState(false);
const handleMonthChange = (e) => {
  const month = e.target.value;

  setActiveMonth(month);
  setActiveGallery(month);
};
  // =========================
  // GALLERY IMAGES
  // =========================

  const exteriorImages = [
    "/images/projects/altitude/Exterior/amphitheatre-viewpoint.jpg",
    "/images/projects/altitude/Exterior/drive-way.jpg",
    "/images/projects/altitude/Exterior/entrence-view.jpeg",
  ];

  const elevationImages = [
    "/images/projects/altitude/Elevation/aerial-view.jpg",
    "/images/projects/altitude/Elevation/apartment-day-view.jpeg",
    "/images/projects/altitude/Elevation/apartment-day-view.jpeg",
    "/images/projects/altitude/Elevation/apartment1-day-view.jpg",
    "/images/projects/altitude/Elevation/apartment-dusk-view.jpg",
    "/images/projects/altitude/Elevation/swimming-pool-view.jpg",
  ];

  const amenitiesImages = [
    "/images/projects/altitude/amenities/amentieis.jpg",
    "/images/projects/altitude/amenities/lobby-entrance.jpeg",
    "/images/projects/altitude/amenities/mini-theatre.jpeg",
  ];

  // =========================
  // ACTIVE IMAGES
  // =========================

const juneImages = [
  "/images/projects/altitude/contructions/june26/p2.jpg",
  "/images/projects/altitude/contructions/june26/p4.jpg",
  "/images/projects/altitude/contructions/june26/p5.jpg",
];

const galleryImages =
  activeGallery === "ext"
    ? exteriorImages
    : activeGallery === "ele"
    ? elevationImages
    : activeGallery === "am"
    ? amenitiesImages
   : activeGallery === "june"
? juneImages
: [];
  // =========================
  // CUSTOM ARROWS
  // =========================

  const renderPrevArrows = (onClickHandler, hasPrev, label) => {
    if (!hasPrev) return null;

    return (
      <button
        type="button"
        onClick={onClickHandler}
        title={label}
        className="absolute left-2 lg:left-[14%] top-1/2 -translate-y-1/2 z-20 bg-[#c08a4d] text-white w-[50px] h-[50px] rounded-full flex items-center justify-center"
      >
        ❮
      </button>
    );
  };

  const renderNextArrows = (onClickHandler, hasNext, label) => {
    if (!hasNext) return null;

    return (
      <button
        type="button"
        onClick={onClickHandler}
        title={label}
        className="absolute right-2 lg:right-[14%] top-1/2 -translate-y-1/2 z-20 bg-[#c08a4d] text-white w-[50px] h-[50px] rounded-full flex items-center justify-center"
      >
        ❯
      </button>
    );
  };

  return (
    <section
      id="gallery"
      className="w-full py-16 bg-[#f5f5f5] flex flex-col items-center"
    >
      {/* HEADING */}
      <h2 className="text-4xl lg:text-6xl font-serif mb-10">Gallery</h2>

      {/* TABS */}
      <div className="flex items-center justify-center mb-10 overflow-x-auto">
        <button
         onClick={() => {
  setActiveGallery("ext");
  setShowMonthSelector(false);
}}
          className={`px-8 py-3 border border-[#d7c3ae] rounded-l-lg transition-all duration-300 ${
            activeGallery === "ext"
              ? "bg-[#c08a4d] text-white"
              : "bg-white text-black"
          }`}
        >
          Exterior
        </button>

        <button
   onClick={() => {
  setActiveGallery("ele");
  setShowMonthSelector(false);
}}
          className={`px-8 py-3 border border-[#d7c3ae] transition-all duration-300 ${
            activeGallery === "ele"
              ? "bg-[#c08a4d] text-white"
              : "bg-white text-black"
          }`}
        >
          Elevation
        </button>

        <button
         onClick={() => {
  setActiveGallery("am");
  setShowMonthSelector(false);
}}
          className={`px-8 py-3 border border-[#d7c3ae] rounded-r-lg transition-all duration-300 ${
            activeGallery === "am"
              ? "bg-[#c08a4d] text-white"
              : "bg-white text-black"
          }`}
        >
          Amenities
        </button>

<button
          onClick={() => {
  setShowMonthSelector(true);
  setActiveMonth("june");
  setActiveGallery("june");
}}
          className={`px-8 py-3 border border-[#d7c3ae] rounded-r-lg transition-all duration-300 ${
  showMonthSelector
    ? "bg-[#c08a4d] text-white"
    : "bg-white text-black"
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
           
                  <option value="june">June 2026</option>
   
                           

          </select>
        </div>
      )}

   {/**    <div className={`${activeGallery == "january" ? "block" : "hidden"}`}>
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
      </div> */}


      {/* CAROUSEL */}
      <div className="w-full">
        <Carousel
          renderArrowPrev={renderPrevArrows}
          renderArrowNext={renderNextArrows}
          showArrows={true}
          autoPlay={true}
          infiniteLoop={true}
          showThumbs={false}
          showIndicators={false}
          showStatus={false}
          swipeable={true}
          emulateTouch={true}
          interval={3000}
        >
          {galleryImages.map((image, index) => (
            <div key={index} className="w-full lg:w-[70%] mx-auto px-4">
              <img
                src={image}
                alt={`Gallery ${index + 1}`}
                className="w-full h-[250px] sm:h-[400px] lg:h-[650px] object-cover rounded-md"
              />
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
