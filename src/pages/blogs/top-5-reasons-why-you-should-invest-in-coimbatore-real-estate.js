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
        <title>Reasons to Invest in Coimbatore | Property Developers</title>
        <meta
          name="description"
          content="Discover why Coimbatore is a prime location for investment. The blog highlights key factors including economic growth, real estate trends, and development opportunities"
        />
        <meta
          property="og:title"
          content="Reasons to Invest in Coimbatore | Property Developers "
        />
        <meta
          property="og:description"
          content="Discover why Coimbatore is a prime location for investment. The blog highlights key factors including economic growth, real estate trends, and development opportunities"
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
          Top 5 - Reasons Why You Should Invest in Coimbatore Real Estate
          </span>
        </div>
      </section>
      <section className="container mx-auto px-4 py-14">
        <div className="flex flex-col gap-12 justify-start items-center">
          <div className="grid gap-12">
            <div className="relative flex flex-col gap-4 items-start justify-center lg:w-2/3 mx-auto">
              <h1 className="text-left text-3xl">
              Top 5 - Reasons Why You Should Invest in Coimbatore Real Estate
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
                  24<sup>th</sup> April 2023
                </span>
                <span>
                  <Image src="/images/icons/user.png" width={12} height={12} />{" "}
                </span>
                <span>By - Infinium</span>
              </div>
              <div className="relative min-h-[300px] lg:min-h-[500px] w-full lg:w-full mx-auto">
                <Image
                  src={"/images/blogs/top_5_reasons_to_invest_in_cbe.jpg"}
                  fill
                  className="object-contain object-right"
                />
              </div>
              


              <p className="text-gray-500"><span className="text-8xl text-black">C</span>oimbatore, which is also known as the “Manchester of South India”, has become a prospect for premium real estate investment. Discover why the city is the ideal place for you to make the leap, whether as a first-time homebuyer or experienced investor, combining growth, affordability, and lifestyle. Continuing on that note, here is a low down on the top five reasons why Coimbatore deserves a spot on your real estate radar</p>

<p className="text-gray-500 font-bold">1.	Rapid Infrastructure Growth</p>
<p className="text-gray-500">Coimbatore has seen a great deal of infrastructure growth in the last few years. Broadening of highways, flyovers, smart city projects, upgradation of public transport, have made intercity and intracity connectivity easier than ever before. Initiatives such as the Coimbatore Metro Rail and Western Ring Road will help in improving property value in the future.</p>

<p className="text-gray-500 font-bold">2.	Strong Industrial & IT Sector</p>
<p className="text-gray-500">The city also emerged as a key industrial centre and has attracted investments from industries such as textiles, engineering and information technology. Demand for quality residential and commercial properties has increased driven by strong employment growth from the leading IT parks in the region, including TIDEL Park, KGISL, KCT, ELCOT SEZ, Hanudev Info Park, Covai Tech Park, SVB Tech Park, TICEL, KPR Tech Park, Aditya Techno Park, L&T IT Park, etc.,</p>

<p className="text-gray-500 font-bold">3.	Affordable Real Estate Market</p>
<p className="text-gray-500">Compared to other metro cities, Coimbatore is available in the real estate space at much affordable rates without compromising on quality. With premium villas, gated community apartments and plotted developments, the cost-to-value ratio here is incredible for end-users and invest ors alike.</p>

<p className="text-gray-500 font-bold">4.	Excellent Quality of Life</p>
<p className="text-gray-500">A pollution free chilling environment with all urban facilities. This climate, the greenery and the reputed educational institutions and world-class healthcare is what attracts families, retirees and NRIs alike. </p>

<p className="text-gray-500">Coimbatore is ideally situated with good connectivity to important metropolitan cities like Chennai, Kochi, and Bangalore, all within a 7-hr drive. It also happens to be one of the prettiest cities in the South of India, and the Queen of the Hill Stations, Ooty, is about 2 hours’ drive away.</p>

<p className="text-gray-500 font-bold">5.	High Rental Returns</p>
<p className="text-gray-500">Property prices in the city’s stable market have steadily appreciated over the past decade. Due to rising immigration and demand for rental spaces close to IT parks and Top schools, Colleges Coimbatore also promises good rental returns for investors.</p>

              {/* <p>Tags:</p>
              <div className="tags flex flex-wrap gap-3">
                <span className="px-4 py-2 border border-gray-800 rounded-2xl">
                  Coimbatore real estate
                </span>
                <span className="px-4 py-2 border border-gray-800 rounded-2xl">
                  Real estate investment{" "}
                </span>
                <span className="px-4 py-2 border border-gray-800 rounded-2xl">
                  Investment opportunities{" "}
                </span>
                <span className="px-4 py-2 border border-gray-800 rounded-2xl">
                  Economic growth{" "}
                </span>
                <span className="px-4 py-2 border border-gray-800 rounded-2xl">
                  {" "}
                  Infrastructure development
                </span>
                <span className="px-4 py-2 border border-gray-800 rounded-2xl">
                  {" "}
                  Affordable housing
                </span>
                <span className="px-4 py-2 border border-gray-800 rounded-2xl">
                  {" "}
                  Residential demand
                </span>
                <span className="px-4 py-2 border border-gray-800 rounded-2xl">
                  {" "}
                  Property market
                </span>
                <span className="px-4 py-2 border border-gray-800 rounded-2xl">
                  {" "}
                  Smart cities
                </span>
                <span className="px-4 py-2 border border-gray-800 rounded-2xl">
                  {" "}
                  Future growth potential
                </span>
                <span className="px-4 py-2 border border-gray-800 rounded-2xl">
                  {" "}
                  Infinium Real Estate
                </span>
              </div> */}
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
