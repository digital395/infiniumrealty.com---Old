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
          Property Investment in Coimbatore: The Cost of Waiting
        </title>

        {/* Meta Description */}
        <meta
          name="description"
          content=" Don't delay your property investment in Coimbatore. Buy home in Coimbatore at Infinium Altitude and secure luxury apartments before prices rise."
        />

        {/* SEO Keywords */}
        <meta
          name="keywords"
          content="
    Property investment in Coimbatore
     Buy home in Coimbatore
    Luxury apartments in Coimbatore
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
            The True Cost of Delaying Your Property Investment in Coimbatore
          </span>
        </div>
      </section>
      <section className="container mx-auto px-4 py-14">
        <div className="flex flex-col gap-12 justify-start items-center">
          <div className="grid gap-12">
            <div className="relative flex flex-col gap-4 items-start justify-center lg:w-2/3 mx-auto">
              <h1 className="text-left text-3xl">
               The True Cost of Delaying Your Property Investment in Coimbatore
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
                  7<sup>th</sup> June 2026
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
                  src={"/images/blogs/2.2.webp"}
                  fill
                  className="object-contain object-right"
                />
              </div>

              <p className="text-gray-500">
                
                  {" "}
                  <span className="text-8xl text-black">W</span>aiting 
             {" "}
                  to buy home in Coimbatore is a costly mistake disguised as patience. In a fast-developing city, delaying your property investment in Coimbatore means watching prices rise while top inventory disappears. Early buyers at Infinium Altitude by Infinium Realty secured premium luxury apartments in Coimbatore at launch prices, gaining an immediate financial edge.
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
                Why Waiting Shrinks Options for Your Property Investment in Coimbatore
              </p>

              <p className="text-gray-500">
               When you hesitate to <span className="text-gray-500 font-bold">buy home in Coimbatore</span>, competitive early pricing closes and choice inventory sells out. Postponing your<span className="text-gray-500 font-bold"> property investment in Coimbatore </span>means missing the best floors and views at Infinium Altitude. Delays simply force you to pay a premium for remaining <span className="text-gray-500 font-bold">luxury apartments in Coimbatore.</span>
              </p>

              <p className="text-gray-500 font-bold">
               Infrastructure Spurred Growth and Property Investment in Coimbatore
              </p>
              <p className="text-gray-500">
               Rapid development in Ganapathy and Saravanampatti means anyone wanting to<span className="text-gray-500 font-bold"> buy home in Coimbatore</span> must act now. Waiting to make your<span className="text-gray-500 font-bold"> property investment in Coimbatore</span> locks you out of rapid equity appreciation. As seen at Infinium Lotus Meadows, buying <span className="text-gray-500 font-bold">luxury apartments in Coimbatore </span>or elite villas early guarantees maximum returns.
              </p>
              <p className="text-gray-500 font-bold">
              Secure Prime Features with Timely Property Investment in Coimbatore
              </p>
              <p className="text-gray-500">
               The best developments sell fast, making it vital to<span className="text-gray-500 font-bold"> buy home in Coimbatore </span>today. A prompt<span className="text-gray-500 font-bold"> property investment in Coimbatore</span> gives you first choice of top layouts and world-class amenities. Early buyers at Infinium Altitude locked in TUV SUD certified <span className="text-gray-500 font-bold">luxury apartments in Coimbatore </span>with 65% open space before prices increased.
              </p>
              <p className="text-gray-500 font-bold">
               Conclusion
              </p>
               <p className="text-gray-500">
                 Coimbatore’s booming market won't wait, and delaying your <span className="text-gray-500 font-bold"> property investment in Coimbatore</span> only drives up your costs. Act today to <span className="text-gray-500 font-bold">buy home in Coimbatore </span>and secure the best entry pricing. Contact Infinium Realty to explore Infinium Altitude or Infinium Lotus Meadows, and claim your choice of<span className="text-gray-500 font-bold"> luxury apartments in Coimbatore</span> now.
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
