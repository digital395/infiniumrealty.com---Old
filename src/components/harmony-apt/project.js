import SplitProject from "@/components/harmony/split-project";

const apartmentProject = {
  kind: "apartment",
  name: "Infinium Harmony Apartments",
  crumb: "Harmony Apartments",
  logo: "/images/projects/hummingbird/logo.png",
  logoAlt: "Infinium Codename Humming Bird",
  hero: "/images/projects/hummingbird/hero.webp",
  overviewImage: "/images/projects/hummingbird/feature.webp",
  featureImage: "/images/projects/hummingbird/3-bhk.webp",
  locationImage: "/images/projects/hummingbird/cta.webp",
  location: "OFF AVINASHI ROAD · COIMBATORE",
  headline: "Where Life Finds Its Own Rhythm",
  price: "₹1.10 Cr*",
  priceLabel: "3 BHK Apartments from",
  overviewTitle: "Thoughtfully Planned Apartment Living",
  overview: "Premium 3 BHK apartments in a thoughtfully planned community at Off Avinashi Road, Coimbatore. A connected address with convenient access to the airport, Reeds World School and the Kalapatti IT corridor.",
  highlights: ["Premium 3 BHK apartments", "Starting from ₹1.10 Cr*", "Convenient city connectivity"],
  details: ["3 BHK apartments", "Thoughtfully planned community", "Near Reeds World School", "Minutes from the airport"],
  floorPlans: [1, 2, 3, 4, 5].map((number) => `/images/projects/harmony/floorplan/apartment/${number}.webp`),
  configurations: [{ bhk: "3 BHK", type: "Apartment", area: "Price on request", price: "₹1.10 Cr onwards*" }],
  specifications: [
    {
      title: "STRUCTURE",
      items: [
        ["Structural System", "RCC Framed Structure designed for seismic compliant (Zone 3)"],
        ["Masonry", "200mm for external walls & 100mm for internal walls"],
        ["Floor-Floor Height (incl. slab)", "Will be maintained at 2950 mm"],
        ["ATT", "Anti-termite treatment will be done"],
      ],
    },
    {
      title: "WALL FINISH",
      items: [
        ["Internal Walls", "Finished with 2 coats of putty, 1 coat of primer & 2 coats of Emulsion"],
        ["Ceiling", "Finished with 2 coats of putty, 1 coat of primer & 2 coats of Emulsion"],
        ["Exterior Walls", "Finished with 1 coat of primer and 2 coats of emulsion paint, with colour as per architect design"],
        ["Bathroom", "Glazed/Matte ceramic wall tile of size 1200 x 600mm for a height of 2100mm & above false ceiling will be finished with a coat of primer"],
        ["Kitchen", "Open Kitchen"],
      ],
    },
    {
      title: "FLOOR FINISH",
      items: [
        ["Living, Dining, Bedrooms & Kitchen", "Vitrified tiles of size 1200mm x 600mm"],
        ["Bathroom", "Anti-skid ceramic tiles of size 600mm x 600mm"],
        ["Balcony / Utility", "Anti-skid ceramic tiles of size 200mm x 1200mm"],
        ["Private Open Terrace (if applicable)", "Pressed clay tile finish"],
        ["Corridor", "Vitrified tiles"],
      ],
    },
    {
      title: "KITCHEN, UTILITY & DINING",
      items: [
        ["Kitchen / Utility", "Open kitchen/utility (plumbing and electrical provision will be provided)"],
        ["Electrical Points", "For chimney, washing machine, dishwasher & water purifier"],
        ["CP Fittings", "Jaquar/equivalent"],
        ["Dining Washbasin", "Countertop wash basin"],
      ],
    },
    {
      title: "BATHROOMS",
      items: [
        ["Sanitary Fixture", "Jaquar/equivalent"],
        ["CP Fittings", "Jaquar/equivalent"],
        ["Bathrooms", "Wall-mounted WC with cistern, health faucet, single-lever diverter, overhead rain shower with a semi-pedestal wash basin"],
      ],
    },
    {
      title: "JOINERY",
      items: [
        ["Main Door", "Teakwood frame with veneer polished shutter of size 1050 x 2100 mm with digital lock (Keycard/fingerprint/PIN access)"],
        ["Bedroom Doors", "Good quality wooden frame with laminated door of size 900 x 2100mm"],
        ["Bathroom Doors", "Good-quality WPC frame with laminated door of size 750 x 2100 mm"],
      ],
    },
    {
      title: "WINDOWS",
      items: [
        ["Windows", "UPVC / aluminium sliding windows, plain glass and grills"],
        ["French Doors", "UPVC / aluminium frame and doors with plain glass"],
      ],
    },
    {
      title: "ELECTRICAL POINTS",
      items: [
        ["Power Supply", "3-phase power supply connection"],
        ["Safety Device", "MCBs and RCCBs"],
        ["Switches & Sockets", "Legrand / equivalent modular box, modular switches and sockets"],
        ["Wires", "Fire Retardant Low Smoke (FRLS) copper wire of a good-quality IS brand"],
        ["Hob Point", "Point provided in the kitchen"],
        ["DTH/TV Points", "Point in living and all bedrooms"],
        ["Internet/FTTH", "Point in living"],
        ["Split Air Conditioner", "Point in living and all bedrooms"],
        ["Exhaust Fan", "Point in living and all bathrooms"],
        ["Geyser", "Geyser point will be provided in all bathrooms"],
        ["Back-up", "3BHK – 750W"],
        ["Home Automation", "Lighting and fans"],
        ["Exhaust Fan", "Point will be given in all bathrooms"],
        ["EV Provision", "Provided in car parking"],
      ],
    },
  ],
};

export default function HarmonyApartmentProject() {
  return <SplitProject project={apartmentProject} />;
}
