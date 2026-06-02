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
            Myth vs Reality: What You Need to Know Before Buying an Apartment -
            An Infinium Perspective
          </span>
        </div>
      </section>
      <section className="container mx-auto px-4 py-14">
        <div className="flex flex-col gap-12 justify-start items-center">
          <div className="grid gap-12">
            <div className="relative flex flex-col gap-4 items-start justify-center lg:w-2/3 mx-auto">
              <h1 className="text-left text-3xl">
                Myth vs Reality: What You Need to Know Before Buying an
                Apartment - An Infinium Perspective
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
                  25<sup>th</sup> August 2025
                </span>
                <span>
                  <Image src="/images/icons/user.png" width={12} height={12} />{" "}
                </span>
                <span>By - Infinium</span>
              </div>
              <div className="relative min-h-[300px] lg:min-h-[500px] w-full lg:w-full mx-auto">
                <Image
                  src={"/images/blogs/myth.jpg"}
                  fill
                  className="object-contain object-right"
                />
              </div>

              <p className="text-gray-500">
                <span className="text-8xl text-black">B</span>uying an apartment
                is one of life’s biggest dreams. But with glossy advertisements
                everywhere, constant advice from friends and family and the fear
                of making the wrong move, it’s easy to fall for myths instead of
                facts. At Infinium, we’ve met countless homebuyers who started
                their journey with doubts but ended up making confident, well -
                informed decisions. Let’s bust some of the common myths around
                home buying and focus on what really matters.
              </p>

              <p className="text-gray-500 font-bold">
                Myth 1: If it’s a branded builder, everything will be perfect.
              </p>
              <p className="text-gray-500">
                Reality: A reputed builder does make a big difference and you
                get better quality, timely delivery, and clear communication.
                But no developer is completely free from small challenges along
                the way. At Infinium, we always encourage buyers to look at
                project approvals, construction progress, and handover schedules
                so they know exactly what to expect.
              </p>

              <p className="text-gray-500 font-bold">
                Myth 2: Ready - to - move - in homes are always better than
                under - construction ones.
              </p>
              <p className="text-gray-500">
                Reality: Ready homes let you see the final product, but they
                usually come with a premium price tag. Under - construction
                homes are often more budget - friendly and allow you to pick
                layouts and floors that suit your needs. With Infinium’s proven
                record of timely delivery, you don’t have to choose between
                value and peace of mind because you get both.
              </p>

              <p className="text-gray-500 font-bold">
                Myth 3: The bigger the list of amenities, the better the
                project.
              </p>
              <p className="text-gray-500">
                Reality: A rooftop infinity pool and mini theatre sound
                impressive, but will you actually use them all? More amenities
                can also mean higher monthly maintenance. That’s why Infinium
                designs projects with thoughtful, useful facilities that add
                real value to your lifestyle without unnecessary expenses.
              </p>

              <p className="text-gray-500 font-bold">
                4. Excellent Quality of Life
              </p>
              <p className="text-gray-500">
                Reality: Yes, premium locations can cost more upfront but they
                also offer unmatched convenience, stronger connectivity, and
                excellent long - term value. Infinium projects are placed in
                well - connected neighborhoods, ensuring you enjoy both a great
                lifestyle today and solid appreciation in the future.{" "}
              </p>

              <p className="text-gray-500 font-bold">
                Myth 5: A lower price means a better deal.
              </p>
              <p className="text-gray-500">
                Reality: A cheap price tag can sometimes hide compromises like
                poor construction, unclear approvals, or a weak location. At
                Infinium, we keep pricing transparent and fair, so you know
                exactly what you’re paying for and why it’s worth it.
              </p>
              <p className="text-gray-500 font-bold">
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
