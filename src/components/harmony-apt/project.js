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
    { title: "STRUCTURE", items: [["Structural System", "RCC framed structure designed for seismic compliance (Zone 3)"], ["Floor-to-Floor Height", "2950 mm"], ["Masonry", "200 mm external walls and 100 mm internal walls"]] },
    { title: "FINISHES", items: [["Living, Dining, Bedrooms & Kitchen", "1200 mm x 600 mm vitrified tiles"], ["Bathroom", "Anti-skid ceramic tiles"], ["Kitchen", "Open kitchen with electrical and plumbing provision"]] },
    { title: "ELECTRICAL", items: [["Power Supply", "3-phase power supply connection"], ["Home Automation", "Lighting and fans"], ["Power Back-up", "750 W for 3 BHK"]] },
  ],
};

export default function HarmonyApartmentProject() {
  return <SplitProject project={apartmentProject} />;
}
