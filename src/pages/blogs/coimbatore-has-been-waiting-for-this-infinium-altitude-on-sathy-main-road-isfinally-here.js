import { Roboto } from "next/font/google";
import Head from "next/head";
import TopHeader from "@/components/top-header";
import Header from "@/components/header";
import Projects from "@/components/projects";
import BrandSection from "@/components/brand-section";
import QueryForm from "@/components/query-form";
import Footer from "@/components/footer";
import Link from "next/link";
import Image from "next/image";
import Whatsapp from "@/components/whatsapp";

const inter = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
});

export default function OurProjects() {
  return (
    <main className={`min-h-screen ${inter.className}`}>
      <Head>
        <title>
          This Is What Your Best Life in Coimbatore Looks Like. And It Starts at
          ₹97 Lakhs
        </title>

        {/* Meta Description */}
        <meta
          name="description"
          content="Explore the major upcoming infrastructure projects in Coimbatore, from transport and smart-city upgrades to industrial parks and connectivity hubs, and learn how they will influence the city’s growth, liveability, and investment potential."
        />

        {/* SEO Keywords */}
        <meta
          name="keywords"
          content="
    Infinium Central 16,
    Luxury villas in Coimbatore,
    Premium villas in Coimbatore,
    Gated community villas in Coimbatore,
    Ramanathapuram luxury villas,
    Mediterranean style villas,
    4 BHK villas in Coimbatore,
    5 BHK villas in Coimbatore,
    Central Studios Coimbatore,
    Elite residential villas,
    RERA approved villas,
    High end gated community,
    Coimbatore real estate,
    Premium villa investment
    "
        />

        {/* Open Graph Meta Tags */}
        <meta
          property="og:title"
          content="Why NRI Investment in Coimbatore Real Estate Is Growing Rapidly"
        />

        <meta
          property="og:description"
          content="Explore the major upcoming infrastructure projects in Coimbatore, from transport and smart-city upgrades to industrial parks and connectivity hubs, and learn how they will influence the city’s growth, liveability, and investment potential."
        />

        <meta property="og:image" content="/images/blogs/coimbatore.jpg" />
      </Head>

      {/* <TopHeader /> */}
      <Header />
      <section className="flex flex-col gap-2 container mx-auto pt-12 blue-text">
        <div className="flex gap-4 items-center justify-center px-4">
          <Link className="underline" href={"/"}>
            Home
          </Link>{" "}
          &gt;{" "}
          <Link className="underline" href={"/blogs"}>
            Blogs
          </Link>
          &gt;{" "}
          <span className="text-gray-400">
            Coimbatore Has Been Waiting for This. Infinium Altitude on Sathy
            Main Road Is Finally Here
          </span>
        </div>
      </section>
      <section className="container mx-auto px-4 py-14">
        <div className="flex flex-col gap-12 justify-start items-center">
          <div className="grid gap-12">
            <div className="relative flex flex-col gap-4 items-start justify-center lg:w-2/3 mx-auto">
              <h1 className="text-left text-3xl">
                Coimbatore Has Been Waiting for This. Infinium Altitude on Sathy
                Main Road Is Finally Here
              </h1>
              <div className="text-gray-500 flex items-center justify-start gap-4">
                <span>
                  <Image
                    src="/images/icons/calendar.png"
                    width={15}
                    className=""
                    height={15}
                  />
                </span>
                <span>
                  15<sup>th</sup> May 2026
                </span>
                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={12}
                    height={12}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>
              <div className="relative min-h-[300px] lg:min-h-[500px] w-full lg:w-full mx-auto">
                <Image
                  src={"/images/blogs/altitude/2altitude16x9.webp"}
                  fill
                  className="object-contain object-right"
                />
              </div>

              <p className="text-gray-500">
                <a
                  href="https://infiniumrealty.com/projects/4bhk-villas-for-sale-coimbatore-central-16"
                  className="underline"
                >
                  {" "}
                  <span className="text-8xl text-black">C</span> oimbatore
                </a>{" "}
                Has Been Waiting for This. Infinium Altitude on Sathy Main Road
                Is Finally Here
              </p>
              {/**  <div className="relative min-h-[300px] lg:min-h-[500px] w-full lg:w-full mx-auto">
                <Image
                  src={"/images/blogs/c16-desktop.jpeg"}
                  fill
                  className="object-contain object-right"
                />
              </div>
              <p className="text-gray-500">
              Today, <a
  href="https://infiniumrealty.com/blogs/top-5-reasons-why-you-should-invest-in-coimbatore-real-estate"
  className="underline"
>
  NRI investment in Coimbatore real estate
</a> {"   "}
 is driven by both emotional connection and strong 
financial returns. 
              </p> */}
              <p className="text-gray-500 font-bold">
                If you have been looking for luxury apartments in Coimbatore
                that genuinely deliver on that promise, the wait is over.
                Infinium Developers has launched Infinium Altitude, a landmark
                high-rise residential community on Sathy Main Road, Ganapathy,
                and it is already redefining what premium living looks like in
                this city.
              </p>

              <p className="text-gray-500 font-bold">
                What Is Infinium Altitude?
              </p>
              <p className="text-gray-500">
                Infinium Altitude is a twin-tower luxury gated community spread
                across 4.05 acres in Ganapathy, Coimbatore. The project offers
                232 premium apartments in 2 BHK, 3 BHK, 3.5 BHK, and 4 BHK
                configurations, with unit sizes ranging from 1,377 sq.ft. to
                3,467 sq.ft. Prices start at just ₹97 Lakhs, with exclusive
                launch pricing offering savings of up to ₹16.7 Lakhs. Whether
                you are a first-time homebuyer looking for a spacious 2 BHK flat
                in Coimbatore or a discerning buyer seeking a signature 4 BHK
                apartment, Altitude has been designed to meet you where your
                aspirations are.
              </p>

              <p className="text-gray-500 font-bold">
                Why Sathy Main Road, Ganapathy?
              </p>
              <p className="text-gray-500">
                Location is everything in real estate, and Infinium Altitude's
                address is one of its strongest assets. Ganapathy on Sathy Road
                sits at the heart of Coimbatore's growth corridor, offering
                seamless connectivity to the city's most important destinations.
                Here is what makes this one of the best locations for
                residential apartments in Coimbatore right now. KG Hospital is
                just 200 metres away. Prozone Mall is 500 metres from the gate.
                Sankara Eye Hospital is within 1 km. Saravanampatti, one of
                Coimbatore's fastest-growing IT and residential zones, is 2.5 km
                away. Gandhipuram, the city's commercial heart, is 4.5 km, and
                MTP Road is 5 km. K'Sirs International School, KCT College &
                Tech Park, and TIDEL Park Peelamedu are all within a 5 km
                radius, making this address ideal for families, working
                professionals, and investors alike. You are not just buying an
                apartment. You are buying into one of the best-connected
                neighbourhoods in Coimbatore.
              </p>
              <p className="text-gray-500 font-bold">
                A True Luxury Community, Not Just a Building
              </p>
              <p className="text-gray-500">
                What separates Infinium Altitude from other new residential
                projects in Coimbatore is the depth of lifestyle it delivers.
                This is a fully curated luxury gated community, built from the
                ground up to offer an experience that is genuinely
                uncompromised.
              </p>
              <p className="text-gray-500">
                Altitude comes with 60+ world-class amenities anchored by the
                largest clubhouse in the locality. Swimming pool, stepped
                reflective pool, jacuzzi, mini theatre, amphitheatre, outdoor
                gym, pickleball court, badminton court, jogging track, business
                centre, aroma garden, reflexology
              </p>
              <p className="text-gray-500">
                pathway, BBQ plaza, rock climbing wall, vine walk, nomad hub,
                and EV charging provisions, among many more. Every amenity has
                been chosen with purpose, so residents wake up every day to a
                lifestyle that most cities only promise.
              </p>
              <p className="text-gray-500">
                The community also features 65% open spaces, ensuring every home
                benefits from natural light, ventilation, and greenery. Premium
                specifications include marble and wooden flooring, tall
                ceilings, and luxury fittings throughout.
              </p>

              <p className="text-gray-500 font-bold">
                Two Towers, Two Ways to Live
              </p>
              <p className="text-gray-500">
                Infinium Altitude is structured across two distinct towers, each
                catering to a different lifestyle aspiration. The Executive
                Tower houses 154 residences in 2 BHK and 3 BHK configurations
                across 14 floors. The Signature Tower offers 78 premium 3.5 BHK
                and 4 BHK homes across 13 floors. Both towers deliver the same
                commitment to quality, with the flexibility to choose what suits
                your life and budget best.
              </p>
              <p>
                Every apartment is 100% Vaastu compliant and the project is TUV
                SUD certified, giving buyers complete confidence in the quality
                of their investment.
              </p>

              <p className="text-gray-500">
                Launch Pricing That Will Not Wait{" "}
              </p>
              <p className="text-gray-500 font-bold">
                Infinium Altitude's launch pricing is one of the most compelling
                offers in the Coimbatore property market today. The 2 BHK is
                available at ₹97 Lakhs (saving ₹2.8 Lakhs), the 3 BHK at ₹1.52
                Crores (saving ₹4 Lakhs), the 3.5 BHK at ₹2.02 Crores (saving
                ₹12.7 Lakhs), and the 4 BHK at ₹2.83 Crores (saving ₹16.7
                Lakhs). Compared to sq.ft. rates on Avinashi Road and Trichy
                Road, Altitude offers unbeatable value for a product of this
                specification, scale, and location.
              </p>

              <p className="text-gray-500">Come See It for Yourself </p>
              <p className="text-gray-500 font-bold">
                The model apartment at Infinium Altitude is now open for visits
                at the project site. If you are searching for premium flats for
                sale in Ganapathy or luxury apartments on Sathy Road,
                Coimbatore, this is your moment.
              </p>

              <p>
                Call
                <a href="tel:+919787010000">97870 10000</a>
                or visit<br></br>
                <a
                  href="https://infiniumrealty.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  www.infiniumrealty.com
                </a>
                <br></br> to book your visit.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Projects />
      <Footer />
      <Whatsapp />
    </main>
  );
}
