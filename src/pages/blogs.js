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
import Services from "@/components/services";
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
          Premium Homes in Coimbatore | Infinium Realty

        </title>
        <meta
          name="description"
          content="Explore premium homes in Coimbatore by Infinium Realty. Discover luxury apartments and villas from the best real estate developers in Coimbatore.
"
        />
        <meta
          property="og:title"
          content="Real Estate Blog | Latest information and updates on property investment | Infinium Realty"
        />
        <meta
          property="og:description"
          content="Best builders in Coimbatore"
        />
        <meta property="og:image" content="/images/blogs/coimbatore.jpg" />
      </Head>
      {/* <TopHeader /> */}
      <Header />
      <section className="flex flex-col gap-2 container mx-auto pt-12 blue-text">
        <h1 className="text-center text-xl">Blogs</h1>
        <div className="flex gap-4 items-center justify-center text-xs">
          <Link className="underline" href={"/"}>
            Home
          </Link>{" "}
          &gt; <span className="text-gray-400">Blogs</span>
        </div>
      </section>
      <section className="container mx-auto px-4 py-14">
        <div className="flex flex-col gap-12 justify-start items-start lg:w-2/3 mx-auto">


          <div className="grid lg:grid-cols-2 gap-12">



{/* =====================================================
    BLOG 25th OCTOBER - PROPERTY INVESTMENT IN COIMBATORE
====================================================== */}

<div className="relative h-[250px] w-full overflow-hidden rounded-lg">
  <Link href="/blogs/oct/property-investment-in-coimbatore-apartments-investment">
    <Image
      src="/images/blogs/oct/Blog-05.webp"
      alt="Property Investment in Coimbatore: What Makes a Home a Long-Term Choice?"
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover object-center"
    />
  </Link>
</div>

<div className="relative flex flex-col gap-4 items-start justify-start">
  <h3 className="text-3xl blue-text">
    <Link href="/blogs/oct/property-investment-in-coimbatore-apartments-investment">
      Property Investment in Coimbatore: What Makes a Home a Long-Term Choice?
    </Link>
  </h3>

  <div className="text-gray-500 flex flex-wrap items-center justify-start gap-4">
    <span>
      <Image
        src="/images/icons/calendar.png"
        width={15}
        height={15}
        alt="Calendar"
      />
    </span>

    <span>25th October 2026</span>

    <span>
      <Image
        src="/images/icons/user.png"
        width={15}
        height={15}
        alt="Author"
      />
    </span>

    <span>By - Infinium</span>
  </div>

  <p className="text-gray-400">
    Explore what makes a property investment in Coimbatore a long-term choice,
    from location and construction quality to adaptable layouts and
    residential planning. 
  </p>

  <Link
    href="/blogs/oct/property-investment-in-coimbatore-apartments-investment"
    className="primary-btn px-6 py-2 rounded-md"
  >
    Read More &gt;&gt;
  </Link>
</div>





{/* =====================================================
    BLOG 20th OCTOBER - GATED COMMUNITY APARTMENTS
====================================================== */}

<div className="relative h-[250px] w-full overflow-hidden rounded-lg">
  <Link href="/blogs/oct/gated-community-apartments-coimbatore-infinium">
    <Image
      src="/images/blogs/oct/Blog-04.webp"
      alt="Gated Community Apartments in Coimbatore: A More Connected Way to Live"
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover object-center"
    />
  </Link>
</div>

<div className="relative flex flex-col gap-4 items-start justify-start">
  <h3 className="text-3xl blue-text">
    <Link href="/blogs/oct/gated-community-apartments-coimbatore-infinium">
      Gated Community Apartments in Coimbatore: A More Connected Way to Live
    </Link>
  </h3>

  <div className="text-gray-500 flex flex-wrap items-center justify-start gap-4">
    <span>
      <Image
        src="/images/icons/calendar.png"
        width={15}
        height={15}
        alt="Calendar"
      />
    </span>

    <span>20th October 2026</span>

    <span>
      <Image
        src="/images/icons/user.png"
        width={15}
        height={15}
        alt="Author"
      />
    </span>

    <span>By - Infinium</span>
  </div>

  <p className="text-gray-400">
    Discover how gated community apartments in Coimbatore combine security,
    privacy, shared facilities, and community living. Explore how Infinium
    Altitude brings a secure gated community experience to modern families.
  </p>

  <Link
    href="/blogs/oct/gated-community-apartments-coimbatore-infinium"
    className="primary-btn px-6 py-2 rounded-md"
  >
    Read More &gt;&gt;
  </Link>
</div>







{/* =====================================================
    BLOG 15th OCTOBER - FUTURE-READY HOMES IN COIMBATORE
====================================================== */}

<div className="relative h-[250px] w-full overflow-hidden rounded-lg">
  <Link href="/blogs/oct/future-ready-homes-coimbatore-infinium">
    <Image
      src="/images/blogs/oct/Blog-03.webp"
      alt="Future-Ready Homes in Coimbatore: Designing for Tomorrow"
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover object-center"
    />
  </Link>
</div>

<div className="relative flex flex-col gap-4 items-start justify-start">
  <h3 className="text-3xl blue-text">
    <Link href="/blogs/oct/future-ready-homes-coimbatore-infinium">
      Future-Ready Homes in Coimbatore: Designing for Tomorrow
    </Link>
  </h3>

  <div className="text-gray-500 flex flex-wrap items-center justify-start gap-4">
    <span>
      <Image
        src="/images/icons/calendar.png"
        width={15}
        height={15}
        alt="Calendar"
      />
    </span>

    <span>15th October 2026</span>

    <span>
      <Image
        src="/images/icons/user.png"
        width={15}
        height={15}
        alt="Author"
      />
    </span>

    <span>By - Infinium</span>
  </div>

  <p className="text-gray-400">
    Discover how Future-Ready Homes in Coimbatore combine adaptable layouts,
    changing work lifestyles, practical design, and community living.
   
  </p>

  <Link
    href="/blogs/oct/future-ready-homes-coimbatore-infinium"
    className="primary-btn px-6 py-2 rounded-md"
  >
    Read More &gt;&gt;
  </Link>
</div>






{/* =====================================================
    BLOG 10th OCTOBER - HIGH-RISE LIVING IN COIMBATORE
====================================================== */}

<div className="relative h-[250px] w-full overflow-hidden rounded-lg">
  <Link href="/blogs/oct/high-rise-living-coimbatore-luxury-apartments">
    <Image
      src="/images/blogs/oct/Blog-02.webp"
      alt="High-Rise Living in Coimbatore: A New Perspective on Urban Living"
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover object-center"
    />
  </Link>
</div>

<div className="relative flex flex-col gap-4 items-start justify-start">
  <h3 className="text-3xl blue-text">
    <Link href="/blogs/oct/high-rise-living-coimbatore-luxury-apartments">
      High-Rise Living in Coimbatore: A New Perspective on Urban Living
    </Link>
  </h3>

  <div className="text-gray-500 flex flex-wrap items-center justify-start gap-4">
    <span>
      <Image
        src="/images/icons/calendar.png"
        width={15}
        height={15}
        alt="Calendar"
      />
    </span>

    <span>10th October 2026</span>

    <span>
      <Image
        src="/images/icons/user.png"
        width={15}
        height={15}
        alt="Author"
      />
    </span>

    <span>By - Infinium</span>
  </div>

  <p className="text-gray-400">
    Discover how high-rise living in Coimbatore is transforming urban
    lifestyles through thoughtfully planned homes, privacy, community
    spaces, and luxury high-rise apartments with lifestyle amenities
    at Infinium Altitude.
  </p>

  <Link
    href="/blogs/oct/high-rise-living-coimbatore-luxury-apartments"
    className="primary-btn px-6 py-2 rounded-md"
  >
    Read More &gt;&gt;
  </Link>
</div>





{/* =====================================================
    BLOG 5th OCTOBER - MODERN LIVING IN COIMBATORE
====================================================== */}

<div className="relative h-[250px] w-full overflow-hidden rounded-lg">
  <Link href="/blogs/oct/modern-living-apartments-coimbatore-infinium">
    <Image
      src="/images/blogs/oct/Blog-01.webp"
      alt="Modern Living in Coimbatore: What Today's Homebuyers Look for in Apartments in Coimbatore"
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover object-center"
    />
  </Link>
</div>

<div className="relative flex flex-col gap-4 items-start justify-start">
  <h3 className="text-3xl blue-text">
    <Link href="/blogs/oct/modern-living-apartments-coimbatore-infinium">
      Modern Living in Coimbatore: What Today’s Homebuyers Look for in Apartments in Coimbatore
    </Link>
  </h3>

  <div className="text-gray-500 flex flex-wrap items-center justify-start gap-4">
    <span>
      <Image
        src="/images/icons/calendar.png"
        width={15}
        height={15}
        alt="Calendar"
      />
    </span>

    <span>5th October 2026</span>

    <span>
      <Image
        src="/images/icons/user.png"
        width={15}
        height={15}
        alt="Author"
      />
    </span>

    <span>By - Infinium</span>
  </div>

  <p className="text-gray-400">
    Discover what today’s homebuyers look for in apartments in Coimbatore,
    from connectivity and thoughtful design to recreation, security,
    open spaces, and lifestyle amenities. 
  </p>

  <Link
    href="/blogs/oct/modern-living-apartments-coimbatore-infinium"
    className="primary-btn px-6 py-2 rounded-md"
  >
    Read More &gt;&gt;
  </Link>
</div>



{/* =====================================================
    BLOG 25th SEPTEMBER - MULTI-FUNCTIONAL HOME
====================================================== */}

<div className="relative h-[250px] w-full overflow-hidden rounded-lg">
  <Link href="/blogs/sep/multi-functional-home-flexible-design-guide">
    <Image
      src="/images/blogs/sep/Blog-05.webp"
      alt="Multi-Functional Spaces: How to Design a Home That Accommodates Work, Wellness, and Hosting"
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover object-center"
    />
  </Link>
</div>

<div className="relative flex flex-col gap-4 items-start justify-start">
  <h3 className="text-3xl blue-text">
    <Link href="/blogs/sep/multi-functional-home-flexible-design-guide">
      Multi-Functional Spaces: How to Design a Home That Accommodates Work, Wellness, and Hosting
    </Link>
  </h3>

  <div className="text-gray-500 flex flex-wrap items-center justify-start gap-4">
    <span>
      <Image
        src="/images/icons/calendar.png"
        width={15}
        height={15}
        alt="Calendar"
      />
    </span>

    <span>25th September 2026</span>

    <span>
      <Image
        src="/images/icons/user.png"
        width={15}
        height={15}
        alt="Author"
      />
    </span>

    <span>By - Infinium</span>
  </div>

  <p className="text-gray-400">
    Discover how a Multi-Functional Home can accommodate work,
    wellness, and hosting through Flexible Home Design, adaptable
    Multi-Purpose Rooms, and thoughtfully planned living spaces.
  </p>

  <Link
    href="/blogs/sep/multi-functional-home-flexible-design-guide"
    className="primary-btn px-6 py-2 rounded-md"
  >
    Read More &gt;&gt;
  </Link>
</div>


{/* =====================================================
    BLOG 20th SEPTEMBER - CUSTOMER REVIEWS
====================================================== */}

<div className="relative h-[250px] w-full overflow-hidden rounded-lg">
  <Link href="/blogs/sep/what-infiniums-customers-say-real-stories">
    <Image
      src="/images/blogs/sep/Blog-04.webp"
      alt="What Infinium’s Customers Say: Real Stories Behind the Reviews"
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover object-center"
    />
  </Link>
</div>

<div className="relative flex flex-col gap-4 items-start justify-start">
  <h3 className="text-3xl blue-text">
    <Link href="/blogs/sep/what-infiniums-customers-say-real-stories">
      What Infinium’s Customers Say: Real Stories Behind the Reviews
    </Link>
  </h3>

  <div className="text-gray-500 flex flex-wrap items-center justify-start gap-4">
    <span>
      <Image
        src="/images/icons/calendar.png"
        width={15}
        height={15}
        alt="Calendar"
      />
    </span>

    <span>20th September 2026</span>

    <span>
      <Image
        src="/images/icons/user.png"
        width={15}
        height={15}
        alt="Author"
      />
    </span>

    <span>By - Infinium</span>
  </div>

  <p className="text-gray-400">
    Explore what homeowner reviews reveal about Infinium’s customer
    experience, from transparent booking and responsive post-handover
    support to the sense of community that makes a house feel like home.
  </p>

  <Link
    href="/blogs/sep/what-infiniums-customers-say-real-stories"
    className="primary-btn px-6 py-2 rounded-md"
  >
    Read More &gt;&gt;
  </Link>
</div>



{/* =====================================================
    BLOG 15th SEPTEMBER - GANAPATHY VS SARAVANAMPATTI
====================================================== */}

<div className="relative h-[250px] w-full overflow-hidden rounded-lg">
  <Link href="/blogs/sep/ganapathy-vs-saravanampatti-coimbatore-micro-markets">
    <Image
      src="/images/blogs/sep/Blog-03.webp"
      alt="Ganapathy vs Saravanampatti: Comparing Coimbatore's Fastest-Growing Micro-Markets"
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover object-center"
    />
  </Link>
</div>

<div className="relative flex flex-col gap-4 items-start justify-start">
  <h3 className="text-3xl blue-text">
    <Link href="/blogs/sep/ganapathy-vs-saravanampatti-coimbatore-micro-markets">
      Ganapathy vs Saravanampatti: Comparing Coimbatore's Fastest-Growing Micro-Markets
    </Link>
  </h3>

  <div className="text-gray-500 flex flex-wrap items-center justify-start gap-4">
    <span>
      <Image
        src="/images/icons/calendar.png"
        width={15}
        height={15}
        alt="Calendar"
      />
    </span>

    <span>15th September 2026</span>

    <span>
      <Image
        src="/images/icons/user.png"
        width={15}
        height={15}
        alt="Author"
      />
    </span>

    <span>By - Infinium</span>
  </div>

  <p className="text-gray-400">
    Compare Ganapathy and Saravanampatti in Coimbatore to understand
    their connectivity, price trajectories, social infrastructure,
    rental demand, and investment potential.
  </p>

  <Link
    href="/blogs/sep/ganapathy-vs-saravanampatti-coimbatore-micro-markets"
    className="primary-btn px-6 py-2 rounded-md"
  >
    Read More &gt;&gt;
  </Link>
</div>




{/* =====================================================
    BLOG 10th SEPTEMBER - ASPIRATIONAL LIVING
====================================================== */}

<div className="relative h-[250px] w-full overflow-hidden rounded-lg">
  <Link href="/blogs/sep/inside-infiniums-design-philosophy-aspirational-living">
    <Image
      src="/images/blogs/sep/Blog-02.webp"
      alt="Inside Infinium's Design Philosophy: What Aspirational Living Actually Looks Like"
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover object-center"
    />
  </Link>
</div>

<div className="relative flex flex-col gap-4 items-start justify-start">
  <h3 className="text-3xl blue-text">
    <Link href="/blogs/sep/inside-infiniums-design-philosophy-aspirational-living">
      Inside Infinium’s Design Philosophy: What "Aspirational Living" Actually Looks Like
    </Link>
  </h3>

  <div className="text-gray-500 flex flex-wrap items-center justify-start gap-4">
    <span>
      <Image
        src="/images/icons/calendar.png"
        width={15}
        height={15}
        alt="Calendar"
      />
    </span>

    <span>10th September 2026</span>

    <span>
      <Image
        src="/images/icons/user.png"
        width={15}
        height={15}
        alt="Author"
      />
    </span>

    <span>By - Infinium</span>
  </div>

  <p className="text-gray-400">
    Discover what Aspirational Living actually means through thoughtful
    Home Design, flexible layouts, natural light, lasting materials,
    and well-planned Community Living with Infinium.
  </p>

  <Link
    href="/blogs/sep/inside-infiniums-design-philosophy-aspirational-living"
    className="primary-btn px-6 py-2 rounded-md"
  >
    Read More &gt;&gt;
  </Link>
</div>



{/* =====================================================
    BLOG 5th SEPTEMBER - SMART HOME
====================================================== */}

<div className="relative h-[250px] w-full overflow-hidden rounded-lg">
  <Link href="/blogs/sep/smart-home-energy-efficient-blueprint">
    <Image
      src="/images/blogs/sep/Blog-01.webp"
      alt="The Ultimate 2026 Smart Home & Energy Efficiency Blueprint"
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover object-center"
    />
  </Link>
</div>

<div className="relative flex flex-col gap-4 items-start justify-start">
  <h3 className="text-3xl blue-text">
    <Link href="/blogs/sep/smart-home-energy-efficient-blueprint">
      The Ultimate 2026 Smart Home & Energy Efficiency Blueprint
    </Link>
  </h3>

  <div className="text-gray-500 flex flex-wrap items-center justify-start gap-4">
    <span>
      <Image
        src="/images/icons/calendar.png"
        width={15}
        height={15}
        alt="Calendar"
      />
    </span>

    <span>5th September 2026</span>

    <span>
      <Image
        src="/images/icons/user.png"
        width={15}
        height={15}
        alt="Author"
      />
    </span>

    <span>By - Infinium</span>
  </div>

  <p className="text-gray-400">
    Discover essential Smart Home and Home Automation upgrades
    for 2026. Explore solar-ready wiring, energy-efficient systems,
    smart locks, and connected security designed to reduce
    long-term costs and improve everyday living.
  </p>

  <Link
    href="/blogs/sep/smart-home-energy-efficient-blueprint"
    className="primary-btn px-6 py-2 rounded-md"
  >
    Read More &gt;&gt;
  </Link>
</div>

  {/* =====================================================
                BLOG 25th  - AMENITIES
            ====================================================== */}

            <div className="relative h-[250px] w-full overflow-hidden rounded-lg">

              <Link href="/blogs/aug/what-amenities-actually-add-value-to-your-property">

                <Image
                  src="/images/blogs/aug/what470x250.webp"
                  alt="What Amenities Actually Add Value to Your Property"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center"
                />

              </Link>

            </div>


            <div className="relative flex flex-col gap-4 items-start justify-start">

              <h3 className="text-3xl blue-text">

                <Link href="/blogs/aug/what-amenities-actually-add-value-to-your-property">

                  What Amenities Actually Add Value to Your Property

                </Link>

              </h3>


              <div className="text-gray-500 flex items-center justify-start gap-4">

                <span>
                  <Image
                    src="/images/icons/calendar.png"
                    width={15}
                    height={15}
                    alt="Calendar"
                  />
                </span>

                <span>
                 25th August 2026
                </span>

                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                    alt="Author"
                  />
                </span>

                <span>
                  By - Infinium
                </span>

              </div>


              <p className="text-gray-400">

                Not all amenities are equal. Here's which ones
                genuinely add value to your property, and which
                ones are just there to look good in the brochure.

              </p>


              <Link
                href="/blogs/aug/what-amenities-actually-add-value-to-your-property"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>

            </div>



{/* =====================================================
                BLOG 20th - DESIGN TRENDS
            ====================================================== */}

            <div className="relative h-[250px] w-full overflow-hidden rounded-lg">

              <Link href="/blogs/aug/design-trends-buyers-are-asking-for-in-2026">

                <Image
                  src="/images/blogs/aug/design470x250.webp"
                  alt="Design Trends Buyers Are Asking For in 2026"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center"
                />

              </Link>

            </div>


            <div className="relative flex flex-col gap-4 items-start justify-start">

              <h3 className="text-3xl blue-text">

                <Link href="/blogs/aug/design-trends-buyers-are-asking-for-in-2026">

                  Design Trends Buyers Are Asking For in 2026

                </Link>

              </h3>


              <div className="text-gray-500 flex items-center justify-start gap-4">

                <span>
                  <Image
                    src="/images/icons/calendar.png"
                    width={15}
                    height={15}
                    alt="Calendar"
                  />
                </span>

                <span>
                  20th August 2026
                </span>

                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                    alt="Author"
                  />
                </span>

                <span>
                  By - Infinium
                </span>

              </div>


              <p className="text-gray-400">

                What are homebuyers actually asking for in 2026?
                A look at the design trends showing up in real
                conversations, not just design blogs.

              </p>


              <Link
                href="/blogs/aug/design-trends-buyers-are-asking-for-in-2026"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>

            </div>



 {/* =====================================================
                BLOG 15th - LOCATION
            ====================================================== */}

            <div className="relative h-[250px] w-full overflow-hidden rounded-lg">

              <Link href="/blogs/aug/location-matters-more-than-size-when-choosing-a-property">

                <Image
                  src="/images/blogs/aug/location470x250.webp"
                  alt="Location Matters More Than Size When Choosing a Property"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center"
                />

              </Link>

            </div>


            <div className="relative flex flex-col gap-4 items-start justify-start">

              <h3 className="text-3xl blue-text">

                <Link href="/blogs/aug/location-matters-more-than-size-when-choosing-a-property">

                  Location Matters More Than Size When Choosing a Property

                </Link>

              </h3>


              <div className="text-gray-500 flex items-center justify-start gap-4">

                <span>
                  <Image
                    src="/images/icons/calendar.png"
                    width={15}
                    height={15}
                    alt="Calendar"
                  />
                </span>

                <span>
                 15th August 2026
                </span>

                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                    alt="Author"
                  />
                </span>

                <span>
                  By - Infinium
                </span>

              </div>


              <p className="text-gray-400">

                Bigger isn't always better. Here's why location
                beats square footage almost every time, and what
                to actually look for before you buy.

              </p>


              <Link
                href="/blogs/aug/location-matters-more-than-size-when-choosing-a-property"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>

            </div>



{/*10th blog*/}

  <div className="relative h-[250px] w-full overflow-hidden rounded-lg">

              <Link href="/blogs/aug/apartment-vs-villa-which-suits-your-lifestyle-better">

                <Image
                  src="/images/blogs/aug/apartment470x25.webp"
                  alt="Apartment vs Villa Which Suits Your Lifestyle Better"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center"
                />

              </Link>

            </div>


            <div className="relative flex flex-col gap-4 items-start justify-start">

              <h3 className="text-3xl blue-text">

                <Link href="/blogs/aug/apartment-vs-villa-which-suits-your-lifestyle-better">

                  Apartment vs Villa: Which Suits Your Lifestyle Better?

                </Link>

              </h3>


              <div className="text-gray-500 flex items-center justify-start gap-4">

                <span>
                  <Image
                    src="/images/icons/calendar.png"
                    width={15}
                    height={15}
                    alt="Calendar"
                  />
                </span>

                <span>
                 10th August 2026
                </span>

                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                    alt="Author"
                  />
                </span>

                <span>
                  By - Infinium
                </span>

              </div>


              <p className="text-gray-400">

                Apartment or villa — which one actually fits how
                you live? A practical, no-fluff comparison to help
                you decide, from the team at Infinium Developers.

              </p>


              <Link
                href="/blogs/aug/apartment-vs-villa-which-suits-your-lifestyle-better"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>

            </div>



{/*5th blog*/}
            <div className="relative h-[250px] w-full overflow-hidden rounded-lg">

              <Link href="/blogs/aug/vastu-tips-for-a-positive-and-functional-home">

                <Image
                  src="/images/blogs/aug/vastu470x250.webp"
                  alt="Vastu Tips for a Positive and Functional Home"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center"
                  priority
                />

              </Link>

            </div>


            <div className="relative flex flex-col gap-4 items-start justify-start">

              <h3 className="text-3xl blue-text">

                <Link href="/blogs/aug/vastu-tips-for-a-positive-and-functional-home">

                  Vastu Tips for a Positive and Functional Home

                </Link>

              </h3>


              <div className="text-gray-500 flex items-center justify-start gap-4">

                <span>
                  <Image
                    src="/images/icons/calendar.png"
                    width={15}
                    height={15}
                    alt="Calendar"
                  />
                </span>

                <span>
                  5th August 2026
                </span>

                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                    alt="Author"
                  />
                </span>

                <span>
                  By - Infinium
                </span>

              </div>


              <p className="text-gray-400">

                Looking for the perfect Vastu-compliant home?
                Discover practical Vastu tips for positive energy,
                better health, and financial growth in your new home.
                Infinium Developers explains what really matters.

              </p>


              <Link
                href="/blogs/aug/vastu-tips-for-a-positive-and-functional-home"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>

            </div>




            {/*blog 25th july update Top Upcoming Developments Shaping the Next Chapter for Coimbatore   */}
            <div className="relative h-[250px] w-full overflow-hidden rounded-lg">
              <Link href="/blogs/july/real-estate-investment-in-coimbatore-guide">
                <Image
                  src="/images/blogs/july/infiniumblog25thc.webp"
                  alt="Premium Homes in Coimbatore"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center"
                  priority
                />
              </Link>
            </div>
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link
                  href={
                    "/blogs/july/real-estate-investment-in-coimbatore-guide"
                  }
                >
                  Real Estate Investment in Coimbatore


                </Link>
              </h3>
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
                  25<sup>th</sup> July 2026
                </span>
                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>

              <p className="text-gray-400">
                Timing dictates success in property markets, and capturing emerging growth corridors is the gold standard for building long-term wealth. For smart buyers looking at Kovai's expanding economy, securing property during initial launch phases ensures maximum capital appreciation.    </p>
              <Link
                href="/blogs/july/real-estate-investment-in-coimbatore-guide"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>

            {/*blog 20th july update Top Upcoming Developments Shaping the Next Chapter for Coimbatore   */}
            <div className="relative h-[250px] w-full overflow-hidden rounded-lg">
              <Link href="/blogs/july/natural-ventilation-in-modern-homes-guide">
                <Image
                  src="/images/blogs/july/infiniumblog20thc.webp"
                  alt="Premium Homes in Coimbatore"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center"
                  priority
                />
              </Link>
            </div>
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link
                  href={
                    "/blogs/july/natural-ventilation-in-modern-homes-guide"
                  }
                >
                  Natural Ventilation in Modern Homes

                </Link>
              </h3>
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
                  20<sup>th</sup> July 2026
                </span>
                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>

              <p className="text-gray-400">
                Coimbatore is celebrated for its pleasant year-round climate, influenced heavily by the surrounding Western Ghats. Infinium Realty champions this advantage by integrating natural ventilation in modern homes across its premier residential portfolio.         </p>
              <Link
                href="/blogs/july/natural-ventilation-in-modern-homes-guide"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>




            {/*blog 15th july update Top Upcoming Developments Shaping the Next Chapter for Coimbatore   */}
            <div className="relative h-[250px] w-full overflow-hidden rounded-lg">
              <Link href="/blogs/july/buying-a-home-in-coimbatore-guide">
                <Image
                  src="/images/blogs/july/infiniumblog15thc.webp"
                  alt="Premium Homes in Coimbatore"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center"
                  priority
                />
              </Link>
            </div>
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link
                  href={
                    "/blogs/july/buying-a-home-in-coimbatore-guide"
                  }
                >
                  Buying a Home in Coimbatore


                </Link>
              </h3>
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
                  15<sup>th</sup> July 2026
                </span>
                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>

              <p className="text-gray-400">
                The Kovai real estate market is expanding rapidly, presenting buyers with an overwhelming array of residential choices. Navigating this landscape requires careful due diligence and research before investing your capital with a builder.              </p>
              <Link
                href="/blogs/july/buying-a-home-in-coimbatore-guide"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>




            {/*blog 10th july update Top Upcoming Developments Shaping the Next Chapter for Coimbatore   */}
            <div className="relative h-[250px] w-full overflow-hidden rounded-lg">
              <Link href="/blogs/july/luxury-apartments-in-coimbatore-guide">
                <Image
                  src="/images/blogs/july/infiniumblog10thc.webp"
                  alt="Premium Homes in Coimbatore"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center"
                  priority
                />
              </Link>
            </div>
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link
                  href={
                    "/blogs/july/luxury-apartments-in-coimbatore-guide"
                  }
                >
                  Luxury Apartments in Coimbatore


                </Link>
              </h3>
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
                  10<sup>th</sup> July 2026
                </span>
                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>

              <p className="text-gray-400">
                Modern homebuyers look beyond basic four-wall structures in search of vibrant communities and smart investments. At Infinium Realty, we anticipate these desires by developing projects like Infinium Altitude and Infinium Sky 9.
              </p>
              <Link
                href="/blogs/july/luxury-apartments-in-coimbatore-guide"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>







            {/*blog july 5th  update Top Upcoming Developments Shaping the Next Chapter for Coimbatore   */}
            <div className="relative h-[250px] w-full overflow-hidden rounded-lg">
              <Link href="/blogs/july/premium-homes-in-coimbatore-guide">
                <Image
                  src="/images/blogs/july/infiniumresize1.webp"
                  alt="Premium Homes in Coimbatore"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center"
                  priority
                />
              </Link>
            </div>
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link
                  href={
                    "/blogs/july/premium-homes-in-coimbatore-guide"
                  }
                >
                  Premium Homes in Coimbatore

                </Link>
              </h3>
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
                  5<sup>th</sup> July 2026
                </span>
                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>

              <p className="text-gray-400">
                The real estate market in Kovai is evolving rapidly as homebuyers prioritize long-term asset value and upscale living. Modern families look beyond mere square footage, demanding excellent construction, prime locations, and top-tier amenities. <strong><a href="https://infiniumrealty.com/" target="_blank" rel="noopener noreferrer">Infinium Realty</a></strong> perfectly answers this call, establishing a strong reputation among the best builders in Coimbatore.

              </p>
              <Link
                href="/blogs/july/premium-homes-in-coimbatore-guide"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>


            {/*blog 2 update Top Upcoming Developments Shaping the Next Chapter for Coimbatore   */}
            <div className="relative min-h-[250px]">
              <Link
                href={
                  "/blogs/how-to-evaluate-a-builder-before-buying-a-home"
                }
              >
                <Image
                  src={"/images/blogs/5.1.webp"}
                  fill
                  className="object-cover object-center"
                />
              </Link>
            </div>

            {/*blog 1 update Top Upcoming Developments Shaping the Next Chapter for Coimbatore   */}
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link
                  href={
                    "/blogs/how-to-evaluate-a-builder-before-buying-a-home"
                  }
                >
                  How to Evaluate a Builder Before Buying a Home
                </Link>
              </h3>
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
                  28<sup>th</sup> June 2026
                </span>
                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>

              <p className="text-gray-400">
                Avoiding wrong developers saves stress, making it vital to learn how to evaluate a builder before buying a home. When filtering the best builders in Coimbatore, check past delivery records. A solid builder credibility checklist helps you partner with trusted teams like Infinium Realty at Infinium Altitude.
                {/* <a
                  className="text-gray-500 "
                  href="https://altitude.infiniumrealty.com/"
                >
                  {" "}
                  Infinium Altitude
                </a>{" "}
                on Sathy Main Road, Ganapathy is built for exactly that moment.
                Not just a home. A complete lifestyle upgrade in the right
                location, at a price that makes it possible right now.{" "} */}
              </p>
              <Link
                href="/blogs/how-to-evaluate-a-builder-before-buying-a-home"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>

            <div className="relative min-h-[250px]">
              <Link
                href={
                  "/blogs/premium-apartments-in-ganapathy"
                }
              >
                <Image
                  src={"/images/blogs/4.1.webp"}
                  fill
                  className="object-cover object-center"
                />
              </Link>
            </div>
            {/*blog 1 update Top Upcoming Developments Shaping the Next Chapter for Coimbatore   */}
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link
                  href={
                    "/blogs/premium-apartments-in-ganapathy"
                  }
                >
                  Secure Your Value in Apartments in Ganapathy
                </Link>
              </h3>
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
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>

              <p className="text-gray-400">
                Ganapathy is a fully developed micro-city with established infrastructure. Buyers choose modern apartments in Ganapathy because the location offers instant daily utility and strong connectivity. Those tracking luxury apartments on Sathy Main Road favor this area for its rapid growth. Infinium Altitude by Infinium Realty offers the perfect property investment in Ganapathy.                {/* <a
                  className="text-gray-500 "
                  href="https://altitude.infiniumrealty.com/"
                >
                  {" "}
                  Infinium Altitude
                </a>{" "}
                on Sathy Main Road, Ganapathy is built for exactly that moment.
                Not just a home. A complete lifestyle upgrade in the right
                location, at a price that makes it possible right now.{" "} */}
              </p>
              <Link
                href="/blogs/premium-apartments-in-ganapathy"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>

            <div className="relative min-h-[250px]">
              <Link
                href={
                  "/blogs/rera-approved-projects-in-coimbatore"
                }
              >
                <Image
                  src={"/images/blogs/3.1.webp"}
                  fill
                  className="object-fill object-center"
                />
              </Link>
            </div>
            {/*blog 1 update Top Upcoming Developments Shaping the Next Chapter for Coimbatore   */}
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link
                  href={
                    "/blogs/rera-approved-projects-in-coimbatore"
                  }
                >
                  How Smart Buyers Secure Their Investment via RERA Approved Projects in Coimbatore
                </Link>
              </h3>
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
                  14<sup>th</sup> June 2026
                </span>
                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>

              <p className="text-gray-400">
                Smart property investors look past marketing fluff to find verified compliance. Understanding the direct benefits of RERA for homebuyers is essential to protecting your savings from risk. Opting for certified properties ensures total legal safety in home buying by making every layout promise legally binding. To provide this peace of mind, premium developments by Infinium Realty, like Infinium Altitude, are built entirely as RERA approved projects in Coimbatore.
                {/* <a
                  className="text-gray-500 "
                  href="https://altitude.infiniumrealty.com/"
                >
                  {" "}
                  Infinium Altitude
                </a>{" "}
                on Sathy Main Road, Ganapathy is built for exactly that moment.
                Not just a home. A complete lifestyle upgrade in the right
                location, at a price that makes it possible right now.{" "} */}
              </p>
              <Link
                href="/blogs/rera-approved-projects-in-coimbatore"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>

            <div className="relative min-h-[250px]">
              <Link
                href={
                  "/blogs/property-investment-in-coimbatore-cost-of-waiting"
                }
              >
                <Image
                  src={"/images/blogs/2.1.webp"}
                  fill
                  className="object-cover object-center"
                />
              </Link>
            </div>
            {/*blog 1 update Top Upcoming Developments Shaping the Next Chapter for Coimbatore   */}
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link
                  href={
                    "/blogs/property-investment-in-coimbatore-cost-of-waiting"
                  }
                >
                  The True Cost of Delaying Your Property Investment in Coimbatore
                </Link>
              </h3>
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
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>

              <p className="text-gray-400">
                Waiting to buy home in Coimbatore is a costly mistake disguised as patience. In a fast-developing city, delaying your property investment in Coimbatore means watching prices rise while top inventory disappears. Early buyers at Infinium Altitude by Infinium Realty secured premium luxury apartments in Coimbatore at launch prices, gaining an immediate financial edge.
                {/* <a
                  className="text-gray-500 "
                  href="https://altitude.infiniumrealty.com/"
                >
                  {" "}
                  Infinium Altitude
                </a>{" "}
                on Sathy Main Road, Ganapathy is built for exactly that moment.
                Not just a home. A complete lifestyle upgrade in the right
                location, at a price that makes it possible right now.{" "} */}
              </p>
              <Link
                href="/blogs/property-investment-in-coimbatore-cost-of-waiting"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>
            {/**bolg1 */}
            <div className="relative min-h-[250px]">
              <Link
                href={
                  "/blogs/apartments-in-saravanampatti-coimbatore-guide"
                }
              >
                <Image
                  src={"/images/blogs/1.1.webp"}
                  fill
                  className="object-cover object-center"
                />
              </Link>
            </div>
            {/*blog 1 update Top Upcoming Developments Shaping the Next Chapter for Coimbatore   */}
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link
                  href={
                    "/blogs/apartments-in-saravanampatti-coimbatore-guide"
                  }
                >
                  Why Saravanampatti is Coimbatore's Most Exciting Address Right Now
                </Link>
              </h3>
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
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>

              <p className="text-gray-400">
                Saravanampatti, once a quiet outskirt of Coimbatore, has been gaining a lot of traction over
                the last decade as it has rapidly become one of the city’s most active residential and
                commercial hubs, and for all good reasons.
                {/* <a
                  className="text-gray-500 "
                  href="https://altitude.infiniumrealty.com/"
                >
                  {" "}
                  Infinium Altitude
                </a>{" "}
                on Sathy Main Road, Ganapathy is built for exactly that moment.
                Not just a home. A complete lifestyle upgrade in the right
                location, at a price that makes it possible right now.{" "} */}
              </p>
              <Link
                href="/blogs/saravanampatti-coimbatore-most-exciting-address"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>

            <div className="relative min-h-[250px]">
              <Link
                href={
                  "/blogs/this-is-what-your-best-life-in-coimbatore-looks-like-and-it-starts-at-rs97-lakhs"
                }
              >
                <Image
                  src={"/images/blogs/altitude/altitude1x1.webp"}
                  fill
                  className="object-cover object-center"
                />
              </Link>
            </div>
            {/*blog 1 update Top Upcoming Developments Shaping the Next Chapter for Coimbatore   */}
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link
                  href={
                    "/blogs/this-is-what-your-best-life-in-coimbatore-looks-like-and-it-starts-at-rs97-lakhs"
                  }
                >
                  This Is What Your Best Life in Coimbatore Looks Like. And It
                  Starts at ₹97 Lakhs
                </Link>
              </h3>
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
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>

              <p className="text-gray-400">
                There is a moment every homebuyer knows. You walk into a space,
                look around, and think: yes, this is it. This is the life I have
                been working towards.
                <a
                  className="text-gray-500 "
                  href="https://altitude.infiniumrealty.com/"
                >
                  {" "}
                  Infinium Altitude
                </a>{" "}
                on Sathy Main Road, Ganapathy is built for exactly that moment.
                Not just a home. A complete lifestyle upgrade in the right
                location, at a price that makes it possible right now.{" "}
              </p>
              <Link
                href="/blogs/this-is-what-your-best-life-in-coimbatore-looks-like-and-it-starts-at-rs97-lakhs"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>

            {/**bolg1 completed */}

            {/**bolg2 */}
            <div className="relative min-h-[250px]">
              <Link
                href={
                  "/blogs/coimbatore-has-been-waiting-for-this-infinium-altitude-on-sathy-main-road-isfinally-here"
                }
              >
                <Image
                  src={"/images/blogs/altitude/2altitude1x1.webp"}
                  fill
                  className="object-cover object-center"
                />
              </Link>
            </div>
            {/*blog 1 update Top Upcoming Developments Shaping the Next Chapter for Coimbatore   */}
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link
                  href={
                    "/blogs/coimbatore-has-been-waiting-for-this-infinium-altitude-on-sathy-main-road-isfinally-here"
                  }
                >
                  Coimbatore Has Been Waiting for This. Infinium Altitude on
                  Sathy Main Road Is Finally Here
                </Link>
              </h3>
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
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>

              <p className="text-gray-400">
                If you have been looking for luxury apartments in Coimbatore
                that genuinely deliver on that promise, the wait is over.
                Infinium Developers has launched Infinium Altitude, a landmark
                high-rise residential community on Sathy Main Road, Ganapathy,
                and it is already redefining what premium living looks like in
                this city.{" "}
              </p>
              <Link
                href="/blogs/coimbatore-has-been-waiting-for-this-infinium-altitude-on-sathy-main-road-isfinally-here"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>
            {/**bolg2 completed  */}
            {/**bolg3 */}
            <div className="relative min-h-[250px]">
              <Link
                href={
                  "/blogs/infinium-central-16-luxury-premium-mediterranean-style-villas-coimbatore"
                }
              >
                <Image
                  src={"/images/blogs/award-mobile.jpeg"}
                  fill
                  className="object-cover object-center"
                />
              </Link>
            </div>
            {/*blog 1 update Top Upcoming Developments Shaping the Next Chapter for Coimbatore   */}
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link
                  href={
                    "/blogs/infinium-central-16-luxury-premium-mediterranean-style-villas-coimbatore"
                  }
                >
                  Infinium Central 16: Luxury, Premium & Mediterranean Style
                  Villas in Coimbatore
                </Link>
              </h3>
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
                  30<sup>th</sup> January 2026
                </span>
                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>

              <p className="text-gray-400">
                Infinium Central 16 is an exclusive villa project that blends
                heritage, sophistication, and contemporary luxury, redefining
                premium villas in Coimbatore. Designed for discerning homeowners
                who value legacy, craftsmanship, and modern comforts, this
                enclave is more than an address it is a tribute to Coimbatore
                real estate and the city’s cultural and architectural
                history.{" "}
              </p>
              <Link
                href="/blogs/infinium-central-16-luxury-premium-mediterranean-style-villas-coimbatore"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>
            {/**bolg3 completed*/}

            <div className="relative min-h-[250px]">
              <Link href={"/blogs/why-nri-coimbatore-real-estate"}>
                <Image
                  src={"/images/blogs/infinium-blog471.jpg"}
                  fill
                  className="object-cover object-center"
                />
              </Link>
            </div>
            {/*blog 1 update Top Upcoming Developments Shaping the Next Chapter for Coimbatore   */}
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link href={"/blogs/why-nri-coimbatore-real-estate"}>
                  Why NRI Investment in Coimbatore Real Estate Is Growing
                  Rapidly
                </Link>
              </h3>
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
                  22<sup>nd</sup> December 2025
                </span>
                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>

              <p className="text-gray-400">
                For many Non-Resident Indians (NRIs) from Tamil Nadu, Coimbatore
                is more than just a city, it’s an emotion. Known for its safety,
                pleasant climate, strong culture, and welcoming lifestyle,
                Coimbatore has emerged as one of the top real estate investment
                destinations for NRIs in South India. Today, NRI investment in
                Coimbatore real estate is driven by both emotional connection
                and strong financial returns.{" "}
              </p>
              <Link
                href="/blogs/why-nri-coimbatore-real-estate"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>

            <div className="relative min-h-[250px]">
              <Link href={"/blogs/transport-connectivity"}>
                <Image
                  src={"/images/blogs/mobile-connectivity.jpg"}
                  fill
                  className="object-cover object-center"
                />
              </Link>
            </div>
            {/*blog 1 update Top Upcoming Developments Shaping the Next Chapter for Coimbatore   */}
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link href={"/blogs/transport-connectivity"}>
                  Top Upcoming Developments Shaping the Next Chapter for
                  Coimbatore
                </Link>
              </h3>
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
                  22<sup>nd</sup> November 2025
                </span>
                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>

              <p className="text-gray-400">
                Coimbatore is poised for a new era of infrastructure-driven
                growth. With its strong industrial foundation and growing
                reputation as a tech-friendly city, Coimbatore’s future depends
                heavily on strategic upgrades in connectivity and urban
                amenities. This blog highlights key verified developments that
                are likely to reshape the city’s landscape and potential.{" "}
              </p>
              <Link
                href="/blogs/transport-connectivity"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>
            {/*blog 1 update on 25th april start  */}
            <div className="relative min-h-[250px]">
              <Link href={"/blogs/lotus-meadows"}>
                <Image
                  src={"/images/blogs/lotus-final-392.jpg"}
                  fill
                  className="object-cover object-center"
                />
              </Link>
            </div>
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link href={"/blogs/lotus-meadows"}>
                  The Grand Launch of Lotus Meadows: A New Chapter in Coimbatore
                  Living
                </Link>
              </h3>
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
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>

              <p className="text-gray-400">
                We are thrilled to announce the grand launch of Infinium Lotus
                Meadows, a premium residential community that redefines luxury
                living in Coimbatore. Located in the fast-growing and
                well-connected neighborhood of Saravanampatti. The grand launch
                event is set for September 12th, 13th, and 14th, offering a
                unique opportunity to explore this exceptional project. .{" "}
              </p>
              <Link
                href="/blogs/lotus-meadows"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>
            <div className="relative min-h-[250px]">
              <Link href={"/blogs/myth-vs-reality"}>
                <Image
                  src={"/images/blogs/myth-400.jpg"}
                  fill
                  className="object-cover object-center"
                />
              </Link>
            </div>

            {/*blog 1 update on 25th april start  */}
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link href={"/blogs/myth-vs-reality"}>
                  Myth vs Reality: What You Need to Know Before Buying an
                  Apartment - An Infinium Perspective
                </Link>
              </h3>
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
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>

              <p className="text-gray-400">
                Buying an apartment is one of life’s biggest dreams. But with
                glossy advertisements everywhere, constant advice from friends
                and family and the fear of making the wrong move, it’s easy to
                fall for myths instead of facts. At Infinium, we’ve met
                countless homebuyers who started their journey with doubts but
                ended up making confident, well - informed decisions. Let’s bust
                some of the common myths around home buying and focus on what
                really matters. .{" "}
              </p>
              <Link
                href="/blogs/myth-vs-reality"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>

            {/*blog 1 update on 25th april end  */}
            <div className="relative min-h-[250px]">
              <Link
                href={
                  "/blogs/top-5-reasons-why-you-should-invest-in-coimbatore-real-estate"
                }
              >
                <Image
                  src={"/images/blogs/top_5_reasons_to_invest_in_cbe.jpg"}
                  fill
                  className="object-cover object-center"
                />
              </Link>
            </div>

            {/*blog 1 update on 25th april start  */}
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link
                  href={
                    "/blogs/top-5-reasons-why-you-should-invest-in-coimbatore-real-estate"
                  }
                >
                  Top 5 - Reasons Why You Should Invest in Coimbatore Real
                  Estate
                </Link>
              </h3>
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
                  24<sup>th</sup> April 2025
                </span>
                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>

              <p className="text-gray-400">
                Coimbatore, which is also known as the “Manchester of South
                India”, has become a prospect for premium real estate
                investment. Discover why the city is the ideal place for you to
                make the leap, whether as a first-time homebuyer or experienced
                investor, combining growth, affordability, and lifestyle.
                Continuing on that note, here is a low down on the top five
                reasons why Coimbatore deserves a spot on your real estate
                radar.{" "}
              </p>
              <Link
                href="/blogs/top-5-reasons-why-you-should-invest-in-coimbatore-real-estate"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>
            {/*blog 2 update on 25th april end  */}
            <div className="relative min-h-[250px]">
              <Link
                href={
                  "/blogs/sky-high-living-exclusive-living-for-those-who-demand-the-best"
                }
              >
                <Image
                  src={"/images/blogs/Blog-banner-sky9.jpg"}
                  fill
                  className="object-cover object-center"
                />
              </Link>
            </div>

            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link
                  href={
                    "/blogs/sky-high-living-exclusive-living-for-those-who-demand-the-best"
                  }
                >
                  Sky High Living: Exclusive Living for those who demand the
                  Best
                </Link>
              </h3>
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
                  29<sup>th</sup> Nov 2024
                </span>
                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>
              <p className="text-gray-400">
                In the heart of Coimbatore, a city known for its rich cultural
                heritage and rapid modernization, lies a residential haven that
                redefines the concept of premium living. Launching Infinium
                Sky9, a majestic 2 and 3 BHK apartment located on
                Veeriyampalayam Road, Goldwins, just a stone's throw away from
                Avinashi Road.{" "}
              </p>
              <Link
                href="/blogs/sky-high-living-exclusive-living-for-those-who-demand-the-best"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="relative min-h-[250px]">
              <Link
                href={
                  "/blogs/infinium-crimson-crest-luxury-living-peelamedu-coimbatore/"
                }
              >
                <Image
                  src={"/images/blogs/Blog1.jpg"}
                  fill
                  className="object-cover object-center"
                />
              </Link>
            </div>
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link
                  href={
                    "/blogs/infinium-crimson-crest-luxury-living-peelamedu-coimbatore/"
                  }
                >
                  Launching Infinium Crimson Crest: A New Benchmark for
                  Astounding Living in Coimbatore
                </Link>
              </h3>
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
                  17<sup>th</sup> Oct 2024
                </span>
                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>
              <p className="text-gray-400">
                At Infinium Developers, we are thrilled to announce the launch
                of Infinium Crimson Crest, premier 2 and 3 BHK apartments in
                Coimbatore that set a new standard for premium living.
              </p>
              <Link
                href="/blogs/infinium-crimson-crest-luxury-living-peelamedu-coimbatore/"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="relative min-h-[250px]">
              <Link
                href={
                  "/blogs/launching-central-16-all-things-you-need-to-know/"
                }
              >
                <Image
                  src={"/images/blogs/reality.jpg"}
                  fill
                  className="object-cover"
                />
              </Link>
            </div>
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link
                  href={
                    "/blogs/launching-central-16-all-things-you-need-to-know/"
                  }
                >
                  From Concept to Reality: All things you need to know about our
                  Soon-to-Be-Launched Project
                </Link>
              </h3>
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
                  13<sup>th</sup> Aug 2024
                </span>
                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>
              <p className="text-gray-400">
                At Infinium Developers, we are delighted to unveil our latest
                project: Infinium Central 16, a collection of luxurious
                Mediterranean-style villas situated in the heart of Coimbatore.
              </p>
              <Link
                href="/blogs/launching-central-16-all-things-you-need-to-know/"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="relative min-h-[250px]">
              <Link
                href={"/blogs/reasons-to-invest-in-coimbatore-prime-location/"}
              >
                <Image
                  src={"/images/blogs/coimbatore.jpg"}
                  fill
                  className="object-cover"
                />
              </Link>
            </div>
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link
                  href={
                    "/blogs/reasons-to-invest-in-coimbatore-prime-location/"
                  }
                >
                  Why Coimbatore Is the Best Place to Invest in Real Estate: A
                  City of Opportunities
                </Link>
              </h3>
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
                  05<sup>th</sup> Jun 2023
                </span>
                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>
              <p className="text-gray-400">
                When it comes to real estate investment, choosing the right
                location is crucial for long-term growth and returns.
              </p>
              <Link
                href="/blogs/reasons-to-invest-in-coimbatore-prime-location/"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="relative min-h-[250px]">
              <Link href={"/blogs/benefits-of-home-loans-in-india/"}>
                <Image
                  src={"/images/blogs/home-loan.jpg"}
                  fill
                  className="object-cover"
                />
              </Link>
            </div>
            <div className="relative flex flex-col gap-4 items-start justify-start">
              <h3 className="text-3xl blue-text">
                <Link href={"/blogs/benefits-of-home-loans-in-india/"}>
                  Unlocking the Power of Home Loans: Exploring the Benefits in
                  India
                </Link>
              </h3>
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
                  07<sup>th</sup> Jun 2023
                </span>
                <span>
                  <Image
                    src="/images/icons/user.png"
                    width={15}
                    height={15}
                  />{" "}
                </span>
                <span>By - Infinium</span>
              </div>
              <p className="text-gray-400">
                Buying a home is a significant milestone in one's life, and for
                most people, it requires financial support
              </p>
              <Link
                href="/blogs/benefits-of-home-loans-in-india/"
                className="primary-btn px-6 py-2 rounded-md"
              >
                Read More &gt;&gt;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <Whatsapp />
    </main>
  );
}
