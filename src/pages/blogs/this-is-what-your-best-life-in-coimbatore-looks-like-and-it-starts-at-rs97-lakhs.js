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
            This Is What Your Best Life in Coimbatore Looks Like. And It Starts
            at ₹97 Lakhs
          </span>
        </div>
      </section>
      <section className="container mx-auto px-4 py-14">
        <div className="flex flex-col gap-12 justify-start items-center">
          <div className="grid gap-12">
            <div className="relative flex flex-col gap-4 items-start justify-center lg:w-2/3 mx-auto">
              <h1 className="text-left text-3xl">
                This Is What Your Best Life in Coimbatore Looks Like. And It
                Starts at ₹97 Lakhs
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
                  16<sup>th</sup> May 2026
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
                  src={"/images/blogs/altitude/altitude16x9.webp"}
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
                  <span className="text-8xl text-black">T</span> here
                </a>{" "}
                is a moment every homebuyer knows. You walk into a space, look
                around, and think: yes, this is it. This is the life I have been
                working towards.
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
                Infinium Altitude on Sathy Main Road, Ganapathy is built for
                exactly that moment. Not just a home. A complete lifestyle
                upgrade in the right location, at a price that makes it possible
                right now.
              </p>

              <p className="text-gray-500 font-bold">
                You Are Not Moving to a Flat. You Are Moving to a Neighbourhood.
              </p>
              <p className="text-gray-500">
                Ganapathy on Sathy Main Road is one of those rare addresses
                where everything just works. KG Hospital is 200 metres away.
                Prozone Mall is a 5-minute walk. Sankara Eye Hospital is within
                1 km. K'Sirs International School, KCT College & Tech Park,
                Gandhipuram, and Saravanampatti are all within easy reach. This
                is not a location waiting to grow. This is a location that has
                already arrived, and Altitude puts you right at the centre of
                it.
              </p>

              <p className="text-gray-500 font-bold">
                60+ Amenities. Because Your Weekends Deserve Better.
              </p>
              <p className="text-gray-500">
                Most apartments give you a gym and a pool and call it a
                lifestyle. Altitude gives you 60+ world class amenities and
                means it. Swimming pool, jacuzzi, mini theatre, outdoor gym,
                pickleball court, aroma garden, reflexology pathway, BBQ plaza,
                rock climbing wall, business centre, and much more. All anchored
                by the largest clubhouse in the locality. This is not a list of
                features. This is what your Saturday looks like when you live at
                Altitude.
              </p>
              <p className="text-gray-500 font-bold">
                Homes Built for the Way You Actually Live
              </p>
              <p className="text-gray-500">
                With 65% open spaces, marble and wooden flooring, tall ceilings,
                and luxury fittings, every home at Altitude is designed to feel
                generous. The Executive Tower offers spacious 2 and 3 BHK homes
                from 1,377 sq.ft. The Signature Tower offers 3.5 and 4 BHK
                residences up to 3,332 sq.ft. Every apartment is 100% Vaastu
                compliant and TUV SUD certified.
              </p>

              <p className="text-gray-500 font-bold">
                Premium. But Not Out of Reach.
              </p>
              <p className="text-gray-500">
                The 2 BHK starts at ₹97 Lakhs. The 3 BHK at ₹1.52 Crores. The
                3.5 BHK at ₹2.02 Crores. The 4 BHK at ₹2.83 Crores. Compared to
                similar projects on Avinashi Road or Trichy Road, this is
                unbeatable value for a community of this scale and
                specification. These are launch prices, and launch prices do not
                last.
              </p>

              <p className="text-gray-500">Your Next Chapter Starts Here</p>
              <p className="text-gray-500 font-bold">
                The model apartment is open. Come see it for yourself.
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
