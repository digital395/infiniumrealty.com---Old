
import { Roboto } from "next/font/google";
import Head from "next/head";

import Header from "@/components/header";
import Projects from "@/components/projects";
import Footer from "@/components/footer";
import Whatsapp from "@/components/whatsapp";

import Link from "next/link";
import Image from "next/image";

const inter = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
});

export default function BlogPage() {
  const title =
    "Inside Infinium’s Design Philosophy: What \"Aspirational Living\" Actually Looks Like";

  const description =
    "Discover what Aspirational Living actually looks like in modern Home Design and Community Living with thoughtful layouts and architecture by Infinium.";

  return (
    <main className={`min-h-screen ${inter.className}`}>
      <Head>
        <title>
          Inside Infinium’s Design Philosophy: What Aspirational Living Means
        </title>

        <meta name="description" content={description} />

        <meta
          name="keywords"
          content="Aspirational Living, Home Design, Community Living, Infinium"
        />

        <link
          rel="canonical"
          href="https://infiniumrealty.com/blog/inside-infiniums-design-philosophy-aspirational-living"
        />

        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta
          property="og:url"
          content="https://infiniumrealty.com/blog/inside-infiniums-design-philosophy-aspirational-living"
        />
        <meta
          property="og:image"
          content="https://infiniumrealty.com/images/blogs/sep/Blog-02.webp"
        />
      </Head>

      <Header />

      {/* Breadcrumb */}
      <section className="flex flex-col gap-2 container mx-auto pt-12 blue-text">
        <div className="flex flex-wrap gap-4 items-center justify-center px-4">
          <Link className="underline" href="/">
            Home
          </Link>

          <span>&gt;</span>

          <Link className="underline" href="/blogs">
            Blogs
          </Link>

          <span>&gt;</span>

          <span className="text-gray-400">{title}</span>
        </div>
      </section>

      {/* Blog Content */}
      <section className="container mx-auto px-4 py-14">
        <div className="flex flex-col gap-12 justify-start items-center">
          <div className="grid gap-12 w-full">
            <article className="relative flex flex-col gap-6 items-start justify-center lg:w-2/3 mx-auto">

              {/* Blog Title */}
              <h1 className="text-3xl text-left">
                {title}
              </h1>

              {/* Date and Author */}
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
                    width={12}
                    height={12}
                    alt="Author"
                  />
                </span>

                <span>By - Infinium</span>
              </div>

              {/* Blog Image */}
              <div className="relative min-h-[300px] lg:min-h-[500px] w-full mx-auto">
                <Image
                  src="/images/blogs/sep/Blog-02.webp"
                  alt="Inside Infinium’s Design Philosophy: What Aspirational Living Actually Looks Like"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-contain object-center"
                />
              </div>

              {/* Introduction */}
              <p className="text-gray-500">
                Every developer uses the phrase{" "}
                <strong>Aspirational Living</strong> somewhere in their
                marketing. Very few explain what it actually means in
                terms of the home you walk into. At{" "}
                <a
                  href="https://infiniumrealty.com/"
                  className="font-bold underline"
                >
                  Infinium
                </a>
                , it comes down to a handful of specific{" "}
                <strong>Home Design</strong> decisions, not a vague
                feeling.
              </p>

              {/* Section 1 */}
              <h2 className="text-xl font-bold">
                Space That Adjusts to How You Actually Live
              </h2>

              <p className="text-gray-500">
                A home designed for <strong>Aspirational Living</strong>{" "}
                is not just bigger, it is more flexible. Rooms that can
                shift between a home office, a guest space, and a quiet
                reading corner without needing a renovation matter more
                to today's buyers than one extra formal living room
                nobody uses.{" "}
                <a
                  href="https://infiniumrealty.com/"
                  className="font-bold underline"
                >
                  Infinium
                </a>
                ’s layouts are planned around how families actually move
                through a day, not how a floor plan looks on paper.
              </p>

              {/* Section 2 */}
              <h2 className="text-xl font-bold">
                Natural Light as a Design Decision, Not an Accident
              </h2>

              <p className="text-gray-500">
                Cross ventilation and window placement get decided early
                in the <strong>Home Design</strong> process, not adjusted
                afterward to fit a structural grid. A home that stays
                naturally lit and airy through most of the day reduces
                both electricity use and that closed-in feeling many
                apartments end up with.
              </p>

              {/* Section 3 */}
              <h2 className="text-xl font-bold">
                Material Choices That Age Well
              </h2>

              <p className="text-gray-500">
                <strong>Aspirational Living</strong> does not mean
                trend-driven. Finishes, fittings, and flooring are chosen
                for how they look and perform five years in, not just on
                the day of handover. A home that still feels current
                after a few years holds its resale value better than one
                that was designed purely around what looked impressive
                at launch.
              </p>

              {/* Section 4 */}
              <h2 className="text-xl font-bold">
                Shared Spaces That Build a Sense of Community Living
              </h2>

              <p className="text-gray-500">
                A well-designed lobby, a clubhouse people actually use,
                and walking paths that get walked—these shape daily life
                far more than an impressive entrance gate.{" "}
                <a
                  href="https://infiniumrealty.com/"
                  className="font-bold underline"
                >
                  Infinium
                </a>{" "}
                prioritizes common spaces that residents return to
                regularly over ones that exist mainly for brochure
                photography, fostering a vibrant atmosphere for{" "}
                <strong>Community Living</strong>.
              </p>

              {/* Section 5 */}
              <h2 className="text-xl font-bold">
                Privacy Within Community Living
              </h2>

              <p className="text-gray-500">
                <strong>Aspirational Living</strong> also means a home
                does not feel like it is on display to every neighbour.
                Thoughtful unit placement, sound insulation, and balcony
                orientation are part of how{" "}
                <a
                  href="https://infiniumrealty.com/"
                  className="font-bold underline"
                >
                  Infinium
                </a>{" "}
                approaches <strong>Home Design</strong>, so{" "}
                <strong>Community Living</strong> does not come at the
                cost of everyday privacy.
              </p>

              {/* Section 6 */}
              <h2 className="text-xl font-bold">
                Why This Matters More Than Amenities Lists
              </h2>

              <p className="text-gray-500">
                Buyers often compare projects by counting amenities. A
                gym, a pool, and a jogging track are all useful, but
                they do not define whether a home feels genuinely well
                designed to live in every day. That comes down to the
                decisions made before construction even starts—the ones
                a buyer rarely sees on a site visit but feels the moment
                they move in.
              </p>

              {/* Section 7 */}
              <h2 className="text-xl font-bold">
                What Aspirational Living Means at Infinium
              </h2>

              <p className="text-gray-500">
                For{" "}
                <a
                  href="https://infiniumrealty.com/"
                  className="font-bold underline"
                >
                  Infinium
                </a>
                , <strong>Aspirational Living</strong> is not a single
                feature or amenity. It is the sum of choices made around
                light, layout, materials, and{" "}
                <strong>Community Living</strong>, built with the
                intention that a home should feel better to live in over
                time, not just look better on the day it is handed over.
              </p>

            </article>
          </div>
        </div>
      </section>

      <Projects />

      <Footer />

      <Whatsapp />
    </main>
  );
}
