import SplitProject from "@/components/harmony/split-project";

const villaProject = {
  kind: "villa",
  name: "Infinium Harmony Villas",
  crumb: "Harmony Villas",
  logo: "/images/projects/harmony/logo.png",
  logoAlt: "Infinium Harmony",
  hero: "/images/projects/harmony/hero.webp",
  overviewImage: "/images/projects/harmony/about.webp",
  featureImage: "/images/projects/harmony/gallery/exterior/10.webp",
  locationImage: "/images/projects/harmony/gallery/elevations/1.webp",
  location: "OFF AVINASHI ROAD · COIMBATORE",
  headline: "Where Life Finds Its Own Rhythm",
  price: "₹3.20 Cr onwards*",
  priceLabel: "3 BHK Villas from",
  overviewTitle: "Spacious Villa Living, In Rhythm With You",
  overview: "A collection of premium 3 and 4 BHK villas at Off Avinashi Road, designed for privacy, generous living spaces and the comfort of a well-connected gated community.",
  highlights: ["35 premium villas", "3 & 4 BHK homes", "From 2,420 sq.ft. onwards"],
  details: ["3 & 4 BHK villas", "Row and individual villa options", "Gated community living", "30+ lifestyle amenities"],
  floorPlans: [1, 2, 3, 4, 5, 6].map((number) => `/images/projects/harmony/floorplan/villa/${number}.webp`),
  configurations: [
    { bhk: "3 BHK", type: "Row Villa", area: "2420 sq.ft.", price: "Price on Request" },
    { bhk: "3 BHK", type: "Individual Villa", area: "2774 sq.ft.", price: "Price on Request" },
    { bhk: "4 BHK", type: "Individual Villa", area: "3831 sq.ft.", price: "Price on Request" },
  ],
  specifications: [
    { title: "STRUCTURE", items: [["Structural System", "RCC framed structure designed for seismic compliance (Zone 3)"], ["Floor-to-Floor Height", "3200 mm"], ["Masonry", "200 mm external walls and 100 mm internal walls"]] },
    { title: "FINISHES", items: [["Living & Dining", "Engineered marble"], ["Bedrooms & Kitchen", "1200 mm x 600 mm vitrified tiles"], ["Private Open Terrace", "Pressed tile finish"]] },
    { title: "ELECTRICAL", items: [["Power Supply", "3-phase power supply connection"], ["Automation", "Lighting and fan control"], ["Power Back-up", "1.5 kW power backup"]] },
  ],
};

export default function HarmonyVillaProject() {
  return <SplitProject project={villaProject} />;
}
