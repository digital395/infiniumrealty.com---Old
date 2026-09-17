import { useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

export default function GallerySection() {
  const [activeGallery, setActiveGallery] = useState("ext");
  const [activeMonth, setActiveMonth] = useState("Sept");
  const [showMonthSelector, setShowMonthSelector] = useState(false);

  // =========================
  // HANDLE MONTH CHANGE
  // =========================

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
  // ACTUAL SITE IMAGES
  // =========================

  // June 2026
  const juneImages = [
    "/images/projects/altitude/contructions/june26/p2.jpg",
    "/images/projects/altitude/contructions/june26/p4.jpg",
    "/images/projects/altitude/contructions/june26/p5.jpg",
  ];

  // July 2026
  const julyImages = [
    "/images/projects/altitude/contructions/july26/P2.jpeg",
    "/images/projects/altitude/contructions/july26/P3.jpeg",
    "/images/projects/altitude/contructions/july26/P6.jpeg",
  ];

  // August 2026
  const augustImages = [
    "/images/projects/altitude/contructions/aug26/P1.jpeg",
    "/images/projects/altitude/contructions/aug26/P2.jpeg",
    "/images/projects/altitude/contructions/aug26/P6.jpeg",
  ];

  // September 2026
  const septemberImages = [
    "/images/projects/altitude/contructions/sep26/P2 (1).jpg",
    "/images/projects/altitude/contructions/sep26/P4.jpg",
    "/images/projects/altitude/contructions/sep26/P6 (1).jpg",
  ];

  // =========================
  // ACTIVE IMAGES
  // =========================

  const galleryImages =
    activeGallery === "ext"
      ? exteriorImages
      : activeGallery === "ele"
      ? elevationImages
      : activeGallery === "am"
      ? amenitiesImages
      : activeGallery === "june"
      ? juneImages
      : activeGallery === "july"
      ? julyImages
      : activeGallery === "aug"
      ? augustImages
      : activeGallery === "sep"
      ? septemberImages
      : [];

  // =========================
  // CUSTOM PREVIOUS ARROW
  // =========================

  const renderPrevArrows = (onClickHandler, hasPrev, label) => {
    if (!hasPrev) return null;

    return (
      <button
        type="button"
        onClick={onClickHandler}
        title={label}
        aria-label={label}
        className="absolute left-2 lg:left-[14%] top-1/2 -translate-y-1/2 z-20 bg-[#c08a4d] text-white w-[50px] h-[50px] rounded-full flex items-center justify-center hover:bg-[#a8753e] transition-all duration-300"
      >
        ❮
      </button>
    );
  };

  // =========================
  // CUSTOM NEXT ARROW
  // =========================

  const renderNextArrows = (onClickHandler, hasNext, label) => {
    if (!hasNext) return null;

    return (
      <button
        type="button"
        onClick={onClickHandler}
        title={label}
        aria-label={label}
        className="absolute right-2 lg:right-[14%] top-1/2 -translate-y-1/2 z-20 bg-[#c08a4d] text-white w-[50px] h-[50px] rounded-full flex items-center justify-center hover:bg-[#a8753e] transition-all duration-300"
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
      {/* =========================
          HEADING
      ========================= */}

      <h2 className="text-4xl lg:text-6xl font-serif mb-10">
        Gallery
      </h2>

      {/* =========================
          MAIN TABS
      ========================= */}

      <div className="flex items-center justify-center mb-10 overflow-x-auto max-w-full px-4">
        {/* Exterior */}

        <button
          type="button"
          onClick={() => {
            setActiveGallery("ext");
            setShowMonthSelector(false);
          }}
          className={`px-6 lg:px-8 py-3 border border-[#d7c3ae] rounded-l-lg transition-all duration-300 whitespace-nowrap ${
            activeGallery === "ext"
              ? "bg-[#c08a4d] text-white"
              : "bg-white text-black"
          }`}
        >
          Exterior
        </button>

        {/* Elevation */}

        <button
          type="button"
          onClick={() => {
            setActiveGallery("ele");
            setShowMonthSelector(false);
          }}
          className={`px-6 lg:px-8 py-3 border border-[#d7c3ae] transition-all duration-300 whitespace-nowrap ${
            activeGallery === "ele"
              ? "bg-[#c08a4d] text-white"
              : "bg-white text-black"
          }`}
        >
          Elevation
        </button>

        {/* Amenities */}

        <button
          type="button"
          onClick={() => {
            setActiveGallery("am");
            setShowMonthSelector(false);
          }}
          className={`px-6 lg:px-8 py-3 border border-[#d7c3ae] transition-all duration-300 whitespace-nowrap ${
            activeGallery === "am"
              ? "bg-[#c08a4d] text-white"
              : "bg-white text-black"
          }`}
        >
          Amenities
        </button>

        {/* Actual Site Images */}

        <button
          type="button"
          onClick={() => {
            setShowMonthSelector(true);
            setActiveMonth("june");
            setActiveGallery("june");
          }}
          className={`px-6 lg:px-8 py-3 border border-[#d7c3ae] rounded-r-lg transition-all duration-300 whitespace-nowrap ${
            showMonthSelector
              ? "bg-[#c08a4d] text-white"
              : "bg-white text-black"
          }`}
        >
          Actual Site Images
        </button>
      </div>

      {/* =========================
          MONTH SELECTOR
      ========================= */}

      {showMonthSelector && (
        <div className="flex flex-col sm:flex-row mb-8 items-center justify-center gap-3">
          <label
            htmlFor="month-select"
            className="font-semibold text-gray-700"
          >
            Select Month:
          </label>

          <select
            id="month-select"
            value={activeMonth}
            onChange={handleMonthChange}
            className="border border-gray-300 rounded-lg px-4 py-2 bg-white outline-none focus:border-[#c08a4d] cursor-pointer"
          >
            <option value="june">June 2026</option>
            <option value="july">July 2026</option>
            <option value="aug">August 2026</option>
            <option value="sep">September 2026</option>
          </select>
        </div>
      )}

      {/* =========================
          CAROUSEL
      ========================= */}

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
          transitionTime={500}
          stopOnHover={true}
        >
          {galleryImages.map((image, index) => (
            <div
              key={image}
              className="w-full lg:w-[70%] mx-auto px-4"
            >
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