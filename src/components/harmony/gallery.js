import { useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

export default function GallerySection() {
  const [activeGallery, setActiveGallery] = useState("ext");

  // =========================================================
  // PREVIOUS ARROW
  // =========================================================

  const renderPrevArrows = (onClickHandler, hasPrev, label) => {
    if (!hasPrev) return null;

    return (
      <button
        type="button"
        onClick={onClickHandler}
        // title={label}
        // aria-label={label}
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

  // =========================================================
  // NEXT ARROW
  // =========================================================

  const renderNextArrows = (onClickHandler, hasNext, label) => {
    if (!hasNext) return null;

    return (
      <button
        type="button"
        onClick={onClickHandler}
        // title={label}
        // aria-label={label}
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
            d="M0.609159 0.562797C1.4029 -0.205344 2.66906 -0.184587 3.43721 0.609159L19.7832 17.5L3.43721 34.3908C2.66906 35.1846 1.4029 35.2053 0.609159 34.4372C-0.184344 33.6691 -0.205344 32.4029 0.562797 31.6092L14.2168 17.5L0.562797 3.39084C-0.205344 2.5971 -0.184344 1.33094 0.609159 0.562797Z"
            fill="white"
          />
        </svg>
      </button>
    );
  };

  // =========================================================
  // CAROUSEL SETTINGS
  // =========================================================

  const carouselSettings = {
    renderArrowPrev: renderPrevArrows,
    renderArrowNext: renderNextArrows,
    showArrows: true,
    autoPlay: true,
    verticalSwipe: "standard",
    swipeable: true,
    preventMovementUntilSwipeScrollTolerance: true,
    swipeScrollTolerance: 50,
    showIndicators: false,
    showThumbs: true,
    thumbWidth: 200,
    infiniteLoop: true,
    showStatus: false,
    centerMode: false,
    interval: 3000,
  };

  // =========================================================
  // ELEVATION
  // =========================================================

const elevationImages = [
  {
    image: "/images/projects/harmony/gallery/elevations/1.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/elevations/2.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/elevations/3.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/elevations/4.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/elevations/5.webp",
    title: "",
  },
    {
    image: "/images/projects/harmony/gallery/elevations/6.webp",
    title: "",
  },
   {
    image: "/images/projects/harmony/gallery/elevations/7.webp",
    title: "",
  },
   {
    image: "/images/projects/harmony/gallery/elevations/8.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/elevations/9.webp",
    title: "",
  },
];

  // =========================================================
  // AMENITIES
  // =========================================================

const amenitiesImages = [
  { image: "/images/projects/harmony/gallery/amenities/1.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/2.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/3.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/4.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/5.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/6.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/7.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/8.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/9.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/10.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/11.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/12.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/13.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/14.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/15.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/16.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/17.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/18.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/19.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/20.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/21.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/22.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/23.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/24.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/25.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/26.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/27.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/28.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/29.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/30.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/31.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/32.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/33.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/34.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/35.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/36.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/37.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/38.webp", title: "" },
  { image: "/images/projects/harmony/gallery/amenities/39.webp", title: "" },
   { image: "/images/projects/harmony/gallery/amenities/40.webp", title: "" },
    { image: "/images/projects/harmony/gallery/amenities/41.webp", title: "" },
     { image: "/images/projects/harmony/gallery/amenities/42.webp", title: "" },
      { image: "/images/projects/harmony/gallery/amenities/43.webp", title: "" },
       { image: "/images/projects/harmony/gallery/amenities/44.webp", title: "" },
       { image: "/images/projects/harmony/gallery/amenities/45.webp", title: "" },
       { image: "/images/projects/harmony/gallery/amenities/46.webp", title: "" },
       { image: "/images/projects/harmony/gallery/amenities/47.webp", title: "" },
       { image: "/images/projects/harmony/gallery/amenities/48.webp", title: "" },

];

  // =========================================================
  // EXTERIOR
  // =========================================================

const exteriorImages = [
  {
    image: "/images/projects/harmony/gallery/exterior/1.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/2.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/3.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/4.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/5.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/6.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/7.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/8.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/9.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/10.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/11.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/12.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/13.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/14.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/15.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/16.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/17.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/18.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/19.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/20.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/21.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/22.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/23.webp",
    title: "",
  },
  {
    image: "/images/projects/harmony/gallery/exterior/24.webp",
    title: "",
  },
];
  const StandardCarousel = ({ images }) => {
    return (
      <Carousel {...carouselSettings}>
        {images.map((item, index) => (
          <div
            key={item.image}
            className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto"
          >
            <img
              className="object-cover w-full lg:h-[550px]"
              alt={item.title || `Gallery Image ${index + 1}`}
              src={item.image}
            />

            {/* {item.title && (
              <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center py-1">
                {item.title}
              </div>
            )} */}
          </div>
        ))}
      </Carousel>
    );
  };

  // =========================================================
  // RETURN
  // =========================================================

  return (
    <section
      id="gallery"
      className="w-full py-14 flex flex-col gap-12"
    >
      {/* =====================================================
          HEADING
      ===================================================== */}

      <h4 className="subheading w-full text-center">
        Gallery
      </h4>

      {/* =====================================================
          MAIN TABS
      ===================================================== */}

      <div className="flex gap-px max-w-full items-center md:justify-center overflow-x-auto">

        {/* EXTERIOR */}

        <button
          type="button"
          onClick={() => {
            setActiveGallery("ext");
          }}
          className={`px-6 py-2 text-center border seperator-border-color rounded-l-lg border-r-0 whitespace-nowrap ${
            activeGallery === "ext" ? "primary-btn" : ""
          }`}
        >
          Exterior
        </button>

        {/* ELEVATION */}

        <button
          type="button"
          onClick={() => {
            setActiveGallery("ele");
          }}
          className={`px-6 py-2 text-center border seperator-border-color whitespace-nowrap ${
            activeGallery === "ele" ? "primary-btn" : ""
          }`}
        >
          Elevation
        </button>

        {/* AMENITIES */}

        <button
          type="button"
          onClick={() => {
            setActiveGallery("am");
          }}
  className={`px-6 py-2 text-center border seperator-border-color whitespace-nowrap rounded-r-lg ${
            activeGallery === "am" ? "primary-btn" : ""
          }`}
        >
          Amenities
        </button>
      
      </div>

      {/* =====================================================
          ELEVATION GALLERY
      ===================================================== */}

      {activeGallery === "ele" && (
        <div className="w-full">
          <StandardCarousel images={elevationImages} />
        </div>
      )}

      {/* =====================================================
          AMENITIES GALLERY
      ===================================================== */}

      {activeGallery === "am" && (
        <div className="w-full">
          <StandardCarousel images={amenitiesImages} />
        </div>
      )}

      {/* =====================================================
          EXTERIOR GALLERY
      ===================================================== */}

      {activeGallery === "ext" && (
        <div className="w-full">
          <StandardCarousel images={exteriorImages} />
        </div>
      )}
    </section>
  );
}






 