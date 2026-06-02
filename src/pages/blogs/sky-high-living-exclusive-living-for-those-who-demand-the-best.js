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
            Sky High Living: Exclusive Living for those who demand the Best
          </span>
        </div>
      </section>
      <section className="container mx-auto px-4 py-14">
        <div className="flex flex-col gap-12 justify-start items-center">
          <div className="grid gap-12">
            <div className="relative flex flex-col gap-4 items-start justify-center lg:w-2/3 mx-auto">
              <h1 className="text-left text-3xl">
                Sky High Living: Exclusive Living for those who demand the Best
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
                  29<sup>th</sup> Nov 2023
                </span>
                <span>
                  <Image src="/images/icons/user.png" width={12} height={12} />{" "}
                </span>
                <span>By - Infinium</span>
              </div>
              <div className="relative min-h-[300px] lg:min-h-[500px] w-full lg:w-full mx-auto">
                <Image
                  src={"/images/blogs/Blog-banner-sky9.jpg"}
                  fill
                  className="object-contain object-right"
                />
              </div>
              <p className="text-gray-500">
                <span className="text-8xl text-black">I</span>n the heart of
                Coimbatore, a city known for its rich cultural heritage and
                rapid modernization, lies a residential haven that redefines the
                concept of premium living. Launching Infinium Sky9, a majestic 2
                and 3 BHK apartment located on Veeriyampalayam Road, Goldwins,
                just a stone's throw away from Avinashi Road. This architectural
                marvel is designed to provide its residents with an unparalleled
                lifestyle experience, where every moment is a celebration of
                luxury, comfort, and convenience.<br/><br/>
              </p>
              <p className="text-gray-500 font-bold">
                1. Aesthetic Design and Layout:
              </p>
              <p className="text-gray-500">
                Infinium Sky 9 boasts of an impressive 'Basement + Stilt + 9
                floors' structure, housing aesthetically designed 2 and 3 BHK
                apartments that range from 827 sq.ft. to 1375 sq.ft. Each
                apartment is carefully crafted to provide ample natural light,
                ventilation, and breathtaking views of the surrounding
                landscape. The efficient planning ensures that there are no
                anti-spaces, making every square foot count.<br/><br/>
              </p>
              <p className="text-gray-500 font-bold">
                2. State-of-the-Art Amenities:
              </p>
              <p className="text-gray-500">
                What sets Infinium Sky 9 apart from other residential projects
                is its incredible array of 35 lifestyle amenities. Imagine
                waking up every morning to a refreshing swim in the sparkling
                pool, followed by an invigorating workout session at the
                state-of-the-art gym. The kids can have a blast at the play
                area, while you unwind with a rejuvenating yoga session or an
                energetic aerobics workout.<br/><br/>
              </p>
              <p className="text-gray-500 font-bold">
                3. Affordable Real Estate:
              </p>
              <p className="text-gray-500">
                Compared to other metropolitan cities in India, Coimbatore
                offers relatively affordable real estate options. The cost of
                living is lower, and property prices are more reasonable, making
                it an attractive choice for both end-users and investors. The
                availability of a wide range of properties, including
                apartments, villas, and commercial spaces, caters to different
                budgets and investment preferences. Investors can capitalize on
                the potential for capital appreciation and rental income, making
                Coimbatore a value-for-money investment destination.<br/><br/>
              </p>
              <p className="text-gray-500 font-bold">
                4. Prime Location and Connectivity:
              </p>
              <p className="text-gray-500">
                Infinium Sky 9's strategic location on Veeriyampalayam Road,
                Goldwins, offers unparalleled connectivity to major hubs in
                Coimbatore. The project is just 2 minutes away from Avinashi
                Road, providing easy access to:<br/>
              </p>
              <p className="text-gray-500 font-bold">
                Other notable amenities include:
                <ul className="pl-2 list-disc font-normal">
                  <li>Exclusive clubhouse for relaxation and socializing</li>
                  <li>Multipurpose hall for hosting events and gatherings</li>
                  <li>
                    Outdoor amphitheater for cultural performances and
                    entertainment
                  </li>
                  <li>
                    Jogging track and walking path for fitness enthusiasts
                  </li>
                  <li>
                    Landscaped gardens and green spaces for a serene ambiance
                  </li>
                </ul><br/>
              </p>
              <p className="text-gray-500 font-bold">
                5. Prime Location and Connectivity:
              </p>
              <p className="text-gray-500">
                Infinium Sky 9's strategic location on Veeriyampalayam Road,
                Goldwins, offers unparalleled connectivity to major hubs in
                Coimbatore. The project is just 2 minutes away from Avinashi
                Road, providing easy access to:<br/>
                <ul className="pl-2 list-disc font-normal">
                  <li>Shopping malls and entertainment centers</li>
                  <li>Educational institutions and hospitals</li>
                  <li>Industrial hubs and commercial centers</li>
                  <li>Public transportation networks and highways</li>
                </ul><br/>
              </p>
              <p className="text-gray-500 font-bold">6. Luxury Redefined:</p>
              <p className="text-gray-500">
                Infinium Sky 9 is more than just a residential project - it's a
                lifestyle statement. Every aspect of the project, from its
                stunning architecture to its world-class amenities, is designed
                to provide an unparalleled living experience. Whether you're a
                busy professional, a growing family, or a retiree looking for a
                peaceful retreat, Infinium Sky9 has something for everyone. Its
                unique blend of elegance, comfort, and convenience makes it the
                perfect choice for those who demand the very best.<br/><br/>
              </p>
              <p className="text-gray-500 font-bold">Conclusion:</p>
              <p className="text-gray-500">
                Infinium Sky 9 is a testament to the fact that luxury living is
                not just about owning a premium property, but about experiencing
                a lifestyle that's truly exceptional. With its stunning design,
                world-class amenities, and prime location, this project is
                poised to redefine the luxury living experience in Coimbatore.
                If you're ready to elevate your lifestyle and experience the
                best that Coimbatore has to offer, look no further than Infinium
                Sky 9. Book your dream home today and discover a world of
                luxury, comfort, and convenience!<br/><br/>
              </p>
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
