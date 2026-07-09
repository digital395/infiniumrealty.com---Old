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
         Premium Apartments in Ganapathy | Infinium Altitude
        </title>

        {/* Meta Description */}
        <meta
          name="description"
          content="Buy luxury apartments in Ganapathy at Infinium Altitude. Secure premium apartments on Sathy Main Road for a safe property investment in Ganapathy."
        />

        {/* SEO Keywords */}
        <meta
          name="keywords"
          content="
    Apartments in Ganapathy
  Apartments on Sathy Main Road
    Property investment in Ganapathy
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
            Secure Your Value in Apartments in Ganapathy
          </span>
        </div>
      </section>
      <section className="container mx-auto px-4 py-14">
        <div className="flex flex-col gap-12 justify-start items-center">
          <div className="grid gap-12">
            <div className="relative flex flex-col gap-4 items-start justify-center lg:w-2/3 mx-auto">
              <h1 className="text-left text-3xl">
               Secure Your Value in Apartments in Ganapathy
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
                  21<sup>st</sup> June 2026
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
                  src={"/images/blogs/4.2.webp"}
                  fill
                  className="object-contain object-right"
                />
              </div>

              <p className="text-gray-500">
                
                  {" "}
                  <span className="text-8xl text-black">G</span>anapathy 
             {" "}
                 is a fully developed micro-city with established infrastructure. Buyers choose modern apartments in Ganapathy because the location offers instant daily utility and strong connectivity. Those tracking luxury apartments on Sathy Main Road favor this area for its rapid growth. Infinium Altitude by Infinium Realty offers the perfect property investment in Ganapathy.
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
                Prime Connectivity for Apartments in Ganapathy
              </p>

              <p className="text-gray-500">
                Living here means having instant access to top hospitals, schools, and malls. Demand for premium <span className="text-gray-500 font-bold">apartments in Ganapathy </span>stays high due to this urban convenience. Choosing upscale  <span className="text-gray-500 font-bold">apartments on Sathy Main Road </span>cuts down your daily commute time. At Infinium Altitude, you get luxury living backed by a stable <span className="text-gray-500 font-bold"> property investment in Ganapathy</span>.
              </p>

              <p className="text-gray-500 font-bold">
               High Returns from Strategic Apartments in Ganapathy
              </p>
              <p className="text-gray-500">
               Limited land supply in an established hub drives consistent capital appreciation. Real estate investors target new  <span className="text-gray-500 font-bold">apartments in Ganapathy  </span>to gain secure, long-term rental income. The high demand for premium  <span className="text-gray-500 font-bold">apartments on Sathy Main Road</span> guarantees excellent resale liquidity. Infinium Altitude maximizes your returns on a  <span className="text-gray-500 font-bold">property investment in Ganapathy</span>.
              </p>
              <p className="text-gray-500 font-bold">
                 Elite Amenities inside Apartments in Ganapathy
              </p>
              <p className="text-gray-500">
                You no longer have to move to remote suburbs to find premium gated communities. Luxury <span className="text-gray-500 font-bold"> apartments in Ganapathy </span>give you master-planned amenities right in the city center. No other <span className="text-gray-500 font-bold"> apartments on Sathy Main Road</span> match this blend of position and lifestyle. Infinium Altitude delivers the ultimate  <span className="text-gray-500 font-bold">property investment in Ganapathy</span>.              
                </p>
              <p className="text-gray-500 font-bold">
               Conclusion
              </p>
               <p className="text-gray-500">
                 Buying premium  <span className="text-gray-500 font-bold">apartments in Ganapathy </span>places your family in an established neighborhood. Do not buy in remote areas when you can secure elite  <span className="text-gray-500 font-bold">apartments on Sathy Main Road</span> today. Protect your capital with a secure  <span className="text-gray-500 font-bold">property investment in Ganapathy</span>. Contact Infinium Realty today to book your unit at Infinium Altitude.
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
