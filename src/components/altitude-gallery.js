import { useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

export default function GallerySection() {
  const [activeGallery, setActiveGallery] = useState("ext");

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

  const galleryImages =
    activeGallery === "ext"
      ? exteriorImages
      : activeGallery === "ele"
        ? elevationImages
        : amenitiesImages;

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
          onClick={() => setActiveGallery("ext")}
          className={`px-8 py-3 border border-[#d7c3ae] rounded-l-lg transition-all duration-300 ${
            activeGallery === "ext"
              ? "bg-[#c08a4d] text-white"
              : "bg-white text-black"
          }`}
        >
          Exterior
        </button>

        <button
          onClick={() => setActiveGallery("ele")}
          className={`px-8 py-3 border border-[#d7c3ae] transition-all duration-300 ${
            activeGallery === "ele"
              ? "bg-[#c08a4d] text-white"
              : "bg-white text-black"
          }`}
        >
          Elevation
        </button>

        <button
          onClick={() => setActiveGallery("am")}
          className={`px-8 py-3 border border-[#d7c3ae] rounded-r-lg transition-all duration-300 ${
            activeGallery === "am"
              ? "bg-[#c08a4d] text-white"
              : "bg-white text-black"
          }`}
        >
          Amenities
        </button>
      </div>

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
