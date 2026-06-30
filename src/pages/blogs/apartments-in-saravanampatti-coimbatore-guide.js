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
          Apartments in Saravanampatti | Infinium Lotus Meadows
        </title>

        {/* Meta Description */}
        <meta
          name="description"
          content="Discover premium 2 & 3 BHK apartments in Saravanampatti at Infinium Lotus Meadows. Enjoy luxury amenities & 100% connectivity. Book today!"
        />

        {/* SEO Keywords */}
        <meta
          name="keywords"
          content="
    Apartments in Saravanampatti
    2 & 3 BHK apartments in Saravanampatti
    Residential apartments in Saravanampatti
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
            Why Saravanampatti is Coimbatore's Most Exciting Address Right Now
          </span>
        </div>
      </section>
      <section className="container mx-auto px-4 py-14">
        <div className="flex flex-col gap-12 justify-start items-center">
          <div className="grid gap-12">
            <div className="relative flex flex-col gap-4 items-start justify-center lg:w-2/3 mx-auto">
              <h1 className="text-left text-3xl">
                Why Saravanampatti is Coimbatore's Most Exciting Address Right Now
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
                  1<sup>st</sup> June 2026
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
                  src={"/images/blogs/1.1.webp"}
                  fill
                  className="object-contain object-right"
                />
              </div>

              <p className="text-gray-500">
                
                  {" "}
                  <span className="text-8xl text-black">S</span>aravanampatti
             {" "}
                  has rapidly transformed into one of Coimbatore’s most vibrant residential hubs because it sits perfectly at the intersection of IT tech parks, top engineering colleges, and essential infrastructure, making premium <span className="text-gray-500 font-bold">apartments in Saravanampatti </span>the absolute best investment choice for modern families looking to get ahead of the market. This brand-new development by Infinium Lotus Meadows stands out from standard <span className="text-gray-500 font-bold">residential apartments in Saravanampatti</span> by offering beautifully landscaped open spaces, unmatched community amenities, and spacious <span className="text-gray-500 font-bold">2 & 3 BHK apartments in Saravanampatti</span> built with a legacy of quality construction and on-time delivery. Bookings have officially begun, making right now the perfect time to secure your dream lifestyle with Infinium.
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
                Why Choose Apartments in Saravanampatti Over Other Areas?
              </p>

              <p className="text-gray-500">
               Investing in premium <span className="text-gray-500 font-bold">2 & 3 BHK apartments in Saravanampatti </span>puts your family right next to Coimbatore's top IT parks and employment hubs. This dynamic connectivity is exactly what separates these luxury homes from generic residential <span className="text-gray-500 font-bold">apartments in Saravanampatti</span>, making it a smart long-term upgrade.

              </p>

              <p className="text-gray-500 font-bold">
                Smart Pricing for Premium Apartments in Saravanampatti
              </p>
              <p className="text-gray-500">
               Locking in high-appreciating <span className="text-gray-500 font-bold">apartments in Saravanampatti</span> today protects your capital from future real estate price surges. Why settle for standard, uninspired <span className="text-gray-500 font-bold">residential apartments in Saravanampatti</span> when Infinium Lotus Meadows gives you master-planned premium living at highly competitive introductory pricing?
              </p>
              <p className="text-gray-500 font-bold">
               Unmatched Infrastructure Near Apartments in Saravanampatti
              </p>
              <p className="text-gray-500">
                Choosing the spacious 2 & 3 BHK <span className="text-gray-500 font-bold">apartments in Saravanampatti</span> at Infinium Lotus Meadows means you are just minutes away from leading hospitals, popular supermarkets, and transport links. This level of everyday convenience sets a completely new lifestyle benchmark for <span className="text-gray-500 font-bold">residential apartments in Saravanampatti.</span>

              </p>
              <p className="text-gray-500 font-bold">
               Conclusion
              </p>
               <p className="text-gray-500">
               Investing in<span className="text-gray-500 font-bold"> apartments in Saravanampatti</span> is the single best decision you can make for your family's future. The beautifully designed <span className="text-gray-500 font-bold">2 & 3 BHK apartments in Saravanampatti</span>at Infinium Lotus Meadows offer the ideal mix of high rental yields, premium amenities, and reliable execution. Don't compromise your capital on ordinary <span className="text-gray-500 font-bold">residential apartments in Saravanampatti</span>—contact Infinium Realty today to book your site visit!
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
