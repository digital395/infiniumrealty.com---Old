import { useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

export default function GallerySection() {
  const [activeGallery, setActiveGallery] = useState("ext");
  const [activeMonth, setActiveMonth] = useState("june2026");
  const [showMonthSelector, setShowMonthSelector] = useState(false);

  // =========================================================
  // MONTH CHANGE
  // =========================================================

  const handleMonthChange = (e) => {
    const month = e.target.value;

    setActiveMonth(month);
    setActiveGallery(month);
  };

  // =========================================================
  // PREVIOUS ARROW
  // =========================================================

  const renderPrevArrows = (onClickHandler, hasPrev, label) => {
    if (!hasPrev) return null;

    return (
      <button
        type="button"
        onClick={onClickHandler}
        title={label}
        aria-label={label}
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
        title={label}
        aria-label={label}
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
  // JANUARY 2026
  // =========================================================

  const januaryImages = [
    "/images/projects/lotus-meadows/construction/jan26/p2.jpg",
    "/images/projects/lotus-meadows/construction/jan26/p7.jpg",
    "/images/projects/lotus-meadows/construction/jan26/p9.jpg",
  ];

  // =========================================================
  // FEBRUARY 2026
  // =========================================================

  const februaryImages = [
    "/images/projects/lotus-meadows/construction/feb26/p1.jpg",
    "/images/projects/lotus-meadows/construction/feb26/p2.jpg",
    "/images/projects/lotus-meadows/construction/feb26/p6.jpg",
  ];

  // =========================================================
  // MARCH 2026
  // =========================================================

  const marchImages = [
    "/images/projects/lotus-meadows/construction/mar26/p1.jpg",
    "/images/projects/lotus-meadows/construction/mar26/p6.jpg",
    "/images/projects/lotus-meadows/construction/mar26/pP8.jpg",
  ];

  // =========================================================
  // APRIL 2026
  // =========================================================

  const aprilImages = [
    "/images/projects/lotus-meadows/construction/apr26/p1.jpg",
    "/images/projects/lotus-meadows/construction/apr26/p3.jpg",
    "/images/projects/lotus-meadows/construction/apr26/p8.jpg",
  ];

  // =========================================================
  // MAY 2026
  // =========================================================

  const mayImages = [
    "/images/projects/lotus-meadows/construction/may26/p2.jpg",
    "/images/projects/lotus-meadows/construction/may26/p3.jpg",
    "/images/projects/lotus-meadows/construction/may26/p5.jpg",
  ];

  // =========================================================
  // JUNE 2026
  // Folder shown in your screenshot:
  // construction/JUN'26__
  // =========================================================

  const juneImages = [
    "/images/projects/lotus-meadows/construction/may26/p2.jpg",
    "/images/projects/lotus-meadows/construction/may26/p3.jpg",
    "/images/projects/lotus-meadows/construction/may26/p5.jpg",
  ];

  // =========================================================
  // JULY 2026
  // =========================================================

  const julyImages = [
    "/images/projects/lotus-meadows/construction/july26/P2.jpeg",
    "/images/projects/lotus-meadows/construction/july26/P4.jpeg",
    "/images/projects/lotus-meadows/construction/july26/p5.jpeg",
  ];

  // =========================================================
  // AUGUST 2026
  // =========================================================

  const augustImages = [
    "/images/projects/lotus-meadows/construction/aug26/P1.jpeg",
    "/images/projects/lotus-meadows/construction/aug26/P2.jpeg",
    "/images/projects/lotus-meadows/construction/aug26/P3.jpeg",
  ];

  // =========================================================
  // SEPTEMBER 2026
  // =========================================================

  const septemberImages = [
    "/images/projects/lotus-meadows/construction/sep26/P1.jpg",
    "/images/projects/lotus-meadows/construction/sep26/P6.jpg",
    "/images/projects/lotus-meadows/construction/sep26/P9.jpg",
  ];

  // =========================================================
  // ELEVATION
  // =========================================================

  const elevationImages = [
    {
      image:
        "/images/projects/lotus-meadows/Elevation/1aerial-day.jpg",
      title: "Aerial View Day",
    },
    {
      image:
        "/images/projects/lotus-meadows/Elevation/2aerial_dusk.jpg",
      title: "Aerial View Dusk",
    },
    {
      image:
        "/images/projects/lotus-meadows/Elevation/3villa-day.jpg",
      title: "Villa Day View",
    },
    {
      image:
        "/images/projects/lotus-meadows/Elevation/4villa-dusk.jpg",
      title: "Villa Dusk View",
    },
    {
      image:
        "/images/projects/lotus-meadows/Elevation/5villa-dusk.jpg",
      title: "Villa Dusk View",
    },
    {
      image:
        "/images/projects/lotus-meadows/Elevation/6villa-dusk.jpg",
      title: "Villa Dusk View",
    },
    {
      image:
        "/images/projects/lotus-meadows/Elevation/7apartment-day.jpg",
      title: "Apartment Day View",
    },
    {
      image:
        "/images/projects/lotus-meadows/Elevation/8apartment-day.jpg",
      title: "Apartment Day View",
    },
    {
      image:
        "/images/projects/lotus-meadows/Elevation/9apartment-dusk.jpg",
      title: "Apartment Dusk View",
    },
    {
      image:
        "/images/projects/lotus-meadows/Elevation/10clubhouse.jpg",
      title: "Clubhouse",
    },
  ];

  // =========================================================
  // AMENITIES
  // =========================================================

  const amenitiesImages = [
    {
      image:
        "/images/projects/lotus-meadows/Amenities/1av-room.jpg",
      title: "AV Room",
    },
    {
      image:
        "/images/projects/lotus-meadows/Amenities/2multipurpose-hall.jpg",
      title: "Multipurpose Hall",
    },
    {
      image:
        "/images/projects/lotus-meadows/Amenities/3osr.jpg",
      title: "OSR",
    },
    {
      image:
        "/images/projects/lotus-meadows/Amenities/4gym.jpg",
      title: "Gym",
    },
    {
      image:
        "/images/projects/lotus-meadows/Amenities/5yoga-room.jpg",
      title: "Yoga Room",
    },
    {
      image:
        "/images/projects/lotus-meadows/Amenities/6outer-gym.jpg",
      title: "Outer Gym",
    },
    {
      image:
        "/images/projects/lotus-meadows/Amenities/7indoor-game.jpg",
      title: "Indoor Game",
    },
    {
      image:
        "/images/projects/lotus-meadows/Amenities/8chess-zoom.jpg",
      title: "Chess Zoom",
    },
    {
      image:
        "/images/projects/lotus-meadows/Amenities/9chess.jpg",
      title: "Chess",
    },
    {
      image:
        "/images/projects/lotus-meadows/Amenities/10kids-play-area.jpg",
      title: "Kids Play Area",
    },
    {
      image:
        "/images/projects/lotus-meadows/Amenities/11minisoccer.jpg",
      title: "Mini Soccer",
    },
    {
      image:
        "/images/projects/lotus-meadows/Amenities/12party-lawn.jpg",
      title: "Party Lawn",
    },
    {
      image:
        "/images/projects/lotus-meadows/Amenities/13party-lawn.jpg",
      title: "Party Lawn",
    },
    {
      image:
        "/images/projects/lotus-meadows/Amenities/14multi-play-court.jpg",
      title: "Multi Play Court",
    },
    {
      image:
        "/images/projects/lotus-meadows/Amenities/15sculpture-court.jpg",
      title: "Sculpture Court",
    },
    {
      image:
        "/images/projects/lotus-meadows/Amenities/16herbal-garden.jpg",
      title: "Herbal Garden",
    },
    {
      image:
        "/images/projects/lotus-meadows/Amenities/17seating-area.jpg",
      title: "Seating Area",
    },
    {
      image:
        "/images/projects/lotus-meadows/Amenities/18lotus-plaza.jpg",
      title: "Lotus Plaza",
    },
  ];

  // =========================================================
  // EXTERIOR
  // =========================================================

  const exteriorImages = [
    {
      image:
        "/images/projects/lotus-meadows/Exterior/1-entrance.jpg",
      title: "Entrance",
    },
    {
      image:
        "/images/projects/lotus-meadows/Exterior/2entry-driveway.jpg",
      title: "Entry Driveway",
    },
    {
      image:
        "/images/projects/lotus-meadows/Exterior/3-entry-driveway-dusk.jpg",
      title: "Entry Driveway Dusk",
    },
    {
      image:
        "/images/projects/lotus-meadows/Exterior/4balcony-street-view.jpg",
      title: "Balcony to Street View",
    },
    {
      image:
        "/images/projects/lotus-meadows/Exterior/5villa-backyard.jpg",
      title: "Villa Backyard",
    },
    {
      image:
        "/images/projects/lotus-meadows/Exterior/6villa-street.jpg",
      title: "Villa Street View",
    },
    {
      image:
        "/images/projects/lotus-meadows/Exterior/7villa-dusk.jpg",
      title: "Villa Dusk View",
    },
    {
      image:
        "/images/projects/lotus-meadows/Exterior/8balcony-view.jpg",
      title: "Balcony View",
    },
    {
      image:
        "/images/projects/lotus-meadows/Exterior/9water-body-dusk.jpg",
      title: "Water Body Dusk",
    },
    {
      image:
        "/images/projects/lotus-meadows/Exterior/10water-body.jpg",
      title: "Water Body",
    },
  ];

  // =========================================================
  // MONTH DATA
  // =========================================================

  const constructionImages = {
    january: januaryImages,
    january2026: januaryImages,

    february: februaryImages,
    february2026: februaryImages,

    march: marchImages,
    march2026: marchImages,

    april: aprilImages,
    april2026: aprilImages,

    may26: mayImages,
    may2026: mayImages,

    june2026: juneImages,

    july26: julyImages,
    july2026: julyImages,

    aug26: augustImages,
    august2026: augustImages,

    sep26: septemberImages,
    september2026: septemberImages,
  };

  // =========================================================
  // CONSTRUCTION CAROUSEL
  // =========================================================

  const ConstructionCarousel = ({ images }) => {
    return (
      <Carousel {...carouselSettings}>
        {images.map((image, index) => (
          <div
            key={image}
            className="w-full relative lg:w-2/3 lg:h-[550px] bg-white flex justify-center items-center mx-auto"
          >
            <img
              className="object-cover w-full lg:h-[550px]"
              alt={`Construction Image ${index + 1}`}
              src={image}
            />
          </div>
        ))}
      </Carousel>
    );
  };

  // =========================================================
  // NORMAL CAROUSEL
  // =========================================================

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

            {item.title && (
              <div className="absolute w-full bg-black/50 text-white bottom-1 left-0 text-center py-1">
                {item.title}
              </div>
            )}
          </div>
        ))}
      </Carousel>
    );
  };

  // =========================================================
  // ACTIVE CONSTRUCTION GALLERY
  // =========================================================

  const activeConstructionImages =
    constructionImages[activeGallery];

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
            setShowMonthSelector(false);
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
            setShowMonthSelector(false);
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
            setShowMonthSelector(false);
          }}
          className={`px-6 py-2 text-center border seperator-border-color whitespace-nowrap ${
            activeGallery === "am" ? "primary-btn" : ""
          }`}
        >
          Amenities
        </button>

        {/* ACTUAL SITE IMAGES */}

        <button
          type="button"
          onClick={() => {
            setShowMonthSelector(true);
            setActiveMonth("june2026"); 
            setActiveGallery("june2026");
          }}
          className={`px-6 whitespace-nowrap py-2 text-center border seperator-border-color rounded-r-lg border-l-0 ${
            showMonthSelector ? "primary-btn" : ""
          }`}
        >
          Actual Site Images
        </button>
      </div>

      {/* =====================================================
          MONTH SELECTOR
      ===================================================== */}

      {showMonthSelector && (
        <div className="flex mb-4 items-center justify-center">
          <label
            htmlFor="month-select"
            className="mr-3 font-semibold"
          >
            Select Month:
          </label>

          <select
            id="month-select"
            value={activeMonth}
            onChange={handleMonthChange}
            className="border border-gray-300 rounded-lg px-4 py-2 bg-white"
          >
            <option value="september2026">
              September 2026
            </option>

            <option value="aug26">
              August 2026
            </option>

            <option value="july26">
              July 2026
            </option>

            <option value="june2026">
              June 2026
            </option>

            <option value="may26">
              May 2026
            </option>

            <option value="april">
              April 2026
            </option>

            <option value="march">
              March 2026
            </option>

            <option value="february">
              February 2026
            </option>

            <option value="january">
              January 2026
            </option>
          </select>
        </div>
      )}

      {/* =====================================================
          ACTUAL SITE / CONSTRUCTION GALLERY
      ===================================================== */}

      {activeConstructionImages && (
        <div className="w-full">
          <ConstructionCarousel
            images={activeConstructionImages}
          />
        </div>
      )}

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






 