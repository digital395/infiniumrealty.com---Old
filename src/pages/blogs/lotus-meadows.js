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
            The Grand Launch of Lotus Meadows: A New Chapter in Coimbatore
            Living
          </span>
        </div>
      </section>
      <section className="container mx-auto px-4 py-14">
        <div className="flex flex-col gap-12 justify-start items-center">
          <div className="grid gap-12">
            <div className="relative flex flex-col gap-4 items-start justify-center lg:w-2/3 mx-auto">
              <h1 className="text-left text-3xl">
                The Grand Launch of Lotus Meadows: A New Chapter in Coimbatore
                Living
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
                  12<sup>th</sup> September 2025
                </span>
                <span>
                  <Image src="/images/icons/user.png" width={12} height={12} />{" "}
                </span>
                <span>By - Infinium</span>
              </div>
              <div className="relative min-h-[300px] lg:min-h-[500px] w-full lg:w-full mx-auto">
                <Image
                  src={"/images/blogs/lotus-900.jpg"}
                  fill
                  className="object-contain object-right"
                />
              </div>

              <p className="text-gray-500">
                <span className="text-8xl text-black">W</span>e are thrilled to
                announce the grand launch of Infinium Lotus Meadows, a premium
                residential community that redefines luxury living in
                Coimbatore. Located in the fast-growing and well-connected
                neighborhood of Saravanampatti. The grand launch event is set
                for September 12th, 13th, and 14th, offering a unique
                opportunity to explore this exceptional project. This isn't just
                a home; it's an elevated living experience thoughtfully curated
                for refined tastes. Spread across 4.21 acres, the development
                features a harmonious blend of 39 premium 3 & 4 BHK villas and
                65 spacious 2 & 3 BHK apartments. Each unit is meticulously
                designed to be Vaastu-friendly, ensuring a flow of positive
                energy, and with a remarkable 60% open space, you'll experience
                maximum natural light and ventilation.
              </p>

              <p className="text-gray-500">
                13th, and 14th, offering a unique opportunity to explore this
                exceptional project. This isn't just a home; it's an elevated
                living experience thoughtfully curated for refined tastes.
                Spread across 4.21 acres, the development features a harmonious
                blend of 39 premium 3 & 4 BHK villas and 65 spacious 2 & 3 BHK
                apartments. Each unit is meticulously designed to be
                Vaastu-friendly, ensuring a flow of positive energy, and with a
                remarkable 60% open space, you'll experience maximum natural
                light and ventilation.
              </p>

              <p className="text-gray-500 font-bold">
                Unmatched Location, Infinite Connectivity
              </p>
              <p className="text-gray-500">
                Infinium Lotus Meadows is strategically situated to offer the
                perfect balance of a calm, serene retreat and urban convenience.
                The community is located just 2 km from CHIL IT Park off Sathy
                Main Road and is within a 4 km drive of KGiSL, KCT Tech Park,
                and Adithya Tech Park. This prime location places you at the
                heart of Coimbatore's bustling IT corridor and provides seamless
                access to other key areas. The location's advantages extend
                beyond the IT hubs. The project is in close proximity to a range
                of reputed educational institutions, making it an ideal choice
                for families. Healthcare is also readily available with renowned
                hospitals. For your lifestyle needs, Prozone Mall is just a 7 km
                drive away. With a proposed Saravanampatti Metro Station just 4
                km away, your commute will be easier than ever.
              </p>

              <p className="text-gray-500 font-bold">
                50+ Lifestyle Amenities for a Life in Full Bloom
              </p>
              <p className="text-gray-500">
                ● For Fitness & Recreation: A state-of-the-art Gym, Pickleball
                Court, Badminton Court, and a dedicated Cricket Turf.
              </p>
              <p className="text-gray-500">
                ● For Work & Leisure: A Business Centre for your professional
                needs and a Thematic Garden for peaceful strolls.
              </p>
              <p className="text-gray-500">
                ● For Community & Comfort: Spacious apartments with minimum wall
                sharing, ensuring unmatched privacy.
              </p>
              <p className="text-gray-500 font-bold">
                A Home Designed for Sophistication and Comfort
              </p>
              <p className="text-gray-500">
                The homes at Lotus Meadows are crafted with a commitment to
                quality and elegance. From 6x4 Vitrified Tiles to premium
                branded electrical and sanitary fittings, every specification
                has been chosen to complement a sophisticated lifestyle. The
                "Sky Villas" offer a unique living experience, providing the
                space and luxury of a villa at the price of an apartment..{" "}
              </p>

              <p className="text-gray-500 font-bold">
                Launch Exclusive Offers!
              </p>
              <p className="text-gray-500">
                Don't miss the opportunity to own a piece of this exceptional
                community. With 2 & 3 BHK apartments starting from Rs. 75 Lacs*
                Onwards and 3 & 4 BHK Villas from Rs. 1.50 Crs* Onwards, Lotus
                Meadows offers a perfect blend of value and luxury. Join us for
                the grand launch on September 12th, 13th, and 14th to explore
                the model homes, experience the amenities, and discover why
                Lotus Meadows is the perfect place to start your new life in
                full bloom.
              </p>
              {/*  <p className="text-gray-500 font-bold">
                Myth 6: Home loans will cover everything.
              </p>
              <p className="text-gray-500">
                Reality: Most banks finance only 80 - 90% of your property’s
                value, and they don’t include registration costs, GST,
                interiors, or membership charges. Infinium’s team guides every
                buyer through these additional expenses, so there are no
                surprises later.
              </p>
              <p className="text-gray-500 font-bold">
                Myth 7: Once I buy, my job is done.
              </p>
              <p className="text-gray-500">
                Reality: Owning a home is more than just signing the papers.
                Choosing the right association, clear documentation, and a solid
                maintenance plan are just as important. Infinium stays connected
                with residents even after handover to ensure everything runs
                smoothly.
              </p>
              <p className="text-gray-500">
                Buying an apartment isn’t only about choosing a beautiful space,
                it's about making a decision that’s smart, safe, and future -
                ready. With Infinium, you get more than just four walls, you get
                prime locations, trusted construction quality, and a lifestyle
                designed for today and tomorrow.
              </p>
              <b>
                Your dream home is closer than you think now you know how to
                choose it with confidence.
              </b>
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
