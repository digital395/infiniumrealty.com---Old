import Image from "next/image";
import { useCallback, useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

const amenities = [
  "Indoor Gym",
  "Party Hall",
  "Sauna",
  "Steam Room",
  "Indoor Games Room",
  "Meeting Room",
  "Yoga/Meditation Room",
  "Clubhouse with Double Height Reception & Lobby",
  "Social Plaza",
  "Fitness Zone",
  "Pet’s Play Zone",
  "Viewing Deck",
  "BBQ Plaza",
  "Pickle Ball Court",
  "Multipurpose Turf",
  "Outdoor Gym",
  "Kid's Play Area",
  "Adventure Park",
  "Tot - Lot Play Area",
  "Senior Citizen's Alcove",
  "Seating Alcove",
  "Yoga Deck",
  "Meditation Garden",
  "Multipurpose / Party Lawn",
  "Stepped Seating",
  "Floor Play - Hopscotch",
  "Sensory Path / Reflexology Pathway",
  "Tree / Palm Court Plaza",
  "Leisure Pathway",
  "Aroma Garden",
  "Garden Of Time / Seasonal Garden",
  "Butterfly / Pollinator Garden",
  "Entry Feature Wall",
  "Entry Water Feature",
  "Entry Plaza",
  "Well Defined Driveway",
  "Featured Lighting For Elevation",
  "Security Room",
  "Maid’s Room & Toilet",
  "Driver’s Room & Toilet",
  "Rain Water Harvesting",
  "Water Treatment Plant",
  "Sewage Treatment Plant",
  "CCTV Surveillance",
  "24 X 7 Security",
  "Intercom Provision",
  "App Based Entry/Exit Controls",
  "Power Backup For Common Areas",
  "Visitor’s Parking",
  "EV Charging Provision"
];

const amenitySlides = [
  {
    name: "Entry Feature Wall / Project Entry",
    image: "/images/projects/harmony/amenities/1.webp",
  },
  {
    name: "Entry Water Feature",
    image: "/images/projects/harmony/amenities/2.webp",
  },
  {
    name: "Tree / Palm Court Plaza",
    image: "/images/projects/harmony/amenities/3.webp",
  },
  {
    name: "Senior Citizen's Alcove",
    image: "/images/projects/harmony/amenities/4.webp",
  },
//   {
//     name: "Leisure Pathway",
//     image: "/images/projects/harmony/amenities/5.webp",
//   },
  {
    name: "Seating Alcove",
    image: "/images/projects/harmony/amenities/6.webp",
  },
  {
    name: "Multi-Play / Pickle Ball Court",
    image: "/images/projects/harmony/amenities/7.webp",
  },
  {
    name: "Multipurpose Court",
    image: "/images/projects/harmony/amenities/8.webp",
  },
  {
    name: "Outdoor Gym",
    image: "/images/projects/harmony/amenities/9.webp",
  },
  {
    name: "Aroma Garden",
    image: "/images/projects/harmony/amenities/10.webp",
  },
  {
    name: "Yoga Deck",
    image: "/images/projects/harmony/amenities/11.webp",
  },
//   {
//     name: "Meditation Garden",
//     image: "/images/projects/harmony/amenities/12.webp",
//   },
//   {
//     name: "Multipurpose / Party Lawn",
//     image: "/images/projects/harmony/amenities/13.webp",
//   },
//   {
//     name: "Stepped Seating",
//     image: "/images/projects/harmony/amenities/14.webp",
//   },
//   {
//     name: "Garden of Time / Seasonal Garden",
//     image: "/images/projects/harmony/amenities/15.webp",
//   },
  {
    name: "Kid's Play Area",
    image: "/images/projects/harmony/amenities/16.webp",
  },
//   {
//     name: "Adventure Park",
//     image: "/images/projects/harmony/amenities/17.webp",
//   },
//   {
//     name: "Tot-Lot Play Area",
//     image: "/images/projects/harmony/amenities/18.webp",
//   },
//   {
//     name: "Butterfly / Pollinator Garden",
//     image: "/images/projects/harmony/amenities/19.webp",
//   },
//   {
//     name: "OSR Entry Plaza",
//     image: "/images/projects/harmony/amenities/20.webp",
//   },
//   {
//     name: "Floor Play - Hopscotch",
//     image: "/images/projects/harmony/amenities/21.webp",
//   },
//   {
//     name: "Sensory Path / Reflexology Pathway",
//     image: "/images/projects/harmony/amenities/22.webp",
//   },
//   {
//     name: "Social Plaza",
//     image: "/images/projects/harmony/amenities/23.webp",
//   },
//   {
//     name: "Fitness Zone",
//     image: "/images/projects/harmony/amenities/24.webp",
//   },
//   {
//     name: "Pet's Play Zone",
//     image: "/images/projects/harmony/amenities/25.webp",
//   },
//   {
//     name: "Viewing Deck",
//     image: "/images/projects/harmony/amenities/26.webp",
//   },
//   {
//     name: "BOQ Plaza",
//     image: "/images/projects/harmony/amenities/27.webp",
//   },
//   {
//     name: "Multipurpose Hall",
//     image: "/images/projects/harmony/amenities/28.webp",
//   },
  {
    name: "Yoga / Meditation Room",
    image: "/images/projects/harmony/amenities/29.webp",
  },
  {
    name: "Gym",
    image: "/images/projects/harmony/amenities/30.webp",
  },
//   {
//     name: "Steam & Sauna",
//     image: "/images/projects/harmony/amenities/31.webp",
//   },
//   {
//     name: "Meeting Room",
//     image: "/images/projects/harmony/amenities/32.webp",
//   },
  {
    name: "Indoor Games",
    image: "/images/projects/harmony/amenities/33.webp",
  },
];

export default function () {
  const [showPopup, setShowPopup] = useState(false);

  const togglePopup = () => setShowPopup(!showPopup);

const [currentSlide, setCurrentSlide] = useState(0);

const next = () => {
  setCurrentSlide((prev) =>
    prev === amenitySlides.length - 1 ? 0 : prev + 1
  );
};

const prev = () => {
  setCurrentSlide((prev) =>
    prev === 0 ? amenitySlides.length - 1 : prev - 1
  );
};

  return (
    <section id="amenities" className="w-full px-4 py-14">
      <div className="container mx-auto flex flex-col gap-4 md:gap-8 items-center justify-center">
        <h4 className="subheading">Amenities</h4>
        <p className="text-center font-semibold text-xl">50 Amenities</p>
        <div className="max-w-full flex flex-col lg:flex-row gap-8 items-start justify-start">
<Carousel
  className="max-w-full mx-auto lg:w-1/2"
  showArrows={false}
  showIndicators={false}
  showThumbs={false}
  infiniteLoop
  showStatus={false}
  autoPlay
  swipeable
  selectedItem={currentSlide}
  onChange={setCurrentSlide}
>
  {amenitySlides.map((amenity, index) => (
    <div key={amenity.name}>
      <div className="h-[50vh] lg:h-[70vh] relative">
        <Image
          src={amenity.image}
          alt={amenity.name}
          fill
          priority={index === 0}
          quality={100}
          className="object-cover"
        />
      </div>

      {/* BUTTONS NEXT TO NAME */}
      <div className="flex justify-center items-center mt-2">
        <button
          type="button"
          onClick={prev}
          className="primary-btn py-2 px-4 rounded-l-full"
        >
          ←
        </button>

        <div className="caption primary-btn py-2 px-4">
          {amenity.name}
        </div>

        <button
          type="button"
          onClick={next}
          className="primary-btn py-2 px-4 rounded-r-full"
        >
          →
        </button>
      </div>
    </div>
  ))}
</Carousel>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-1 lg:gap-4 items-center justify-center">
            {amenities.slice(0, 26).map((item, index) => (
              <div key={index} className="flex gap-3">
                <span className="text-4xl gold-text">*</span>
                {item}
              </div>
            ))}
            <div className="flex gap-2 justify-start items-start">
              <span className="text-4xl gold-text">*</span>
              <button
                onClick={togglePopup}
                className="w-full md:w-auto bg-[#b48843] py-1 px-2 rounded-sm text-white text-sm md:text-base"
              >
                And Many More
              </button>
            </div>
          </div>
          {showPopup && (
            <div className="fixed inset-0 bg-primary bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-gray-100 px-8 pb-8 relative rounded-lg max-w-6xl max-h-[80vh] overflow-y-scroll">
                <div className="sticky top-0">
                  <button
                    onClick={togglePopup}
                    className="bg-[#b48843] absolute text-black px-4 py-2 rounded-lg hover:bg-opacity-90 top-2 right-2 transition-colors duration-300"
                  >
                    X
                  </button>
                  <h2 className="bg-gray-100 text-3xl text-[#b48843] md:flex md:justify-center md:items-center font-bold mb-6 py-2">
                    Amenities
                  </h2>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-1 lg:gap-4 items-center justify-center">
                  {amenities.map((item, index) => (
                    <div key={index} className="flex gap-3 items-start">
                      <span className="text-4xl gold-text">*</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
