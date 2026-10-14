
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
    "Multi-Functional Spaces: How to Design a Home That Accommodates Work, Wellness, and Hosting";

  const description =
    "Learn how to design a Multi-Functional Home with flexible spaces and Multi-Purpose Rooms for modern living, crafted thoughtfully by Infinium.";

  return (
    <main className={`min-h-screen ${inter.className}`}>
      <Head>
        <title>
          Multi-Functional Home Design: Work, Wellness & Hosting | Infinium
        </title>

        <meta name="description" content={description} />

        <meta
          name="keywords"
          content="Multi-Functional Home, Flexible Home Design, Multi-Purpose Rooms, Infinium"
        />

        <link
          rel="canonical"
          href="https://infiniumrealty.com/blog/multi-functional-home-flexible-design-guide"
        />

        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />

        <meta
          property="og:url"
          content="https://infiniumrealty.com/blog/multi-functional-home-flexible-design-guide"
        />

        <meta
          property="og:image"
          content="https://infiniumrealty.com/images/blogs/sep/Blog-05.webp"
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

                <span>25th September 2026</span>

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
                  src="/images/blogs/sep/Blog-05.webp"
                  alt="Multi-Functional Spaces: How to Design a Home That Accommodates Work, Wellness, and Hosting"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-contain object-center"
                />
              </div>

              {/* Introduction */}
              <p className="text-gray-500">
                A home today needs to do more than it used to. The same
                four walls now need to function as a workplace, a place
                to unwind, and a space that can host people comfortably,
                sometimes all in the same week. Creating a{" "}
                <a
                  href="https://infiniumrealty.com/"
                  className="font-bold underline"
                >
                  Multi-Functional Home
                </a>{" "}
                requires a fresh approach that differs significantly
                from traditional layout planning.
              </p>

              {/* Section 1 */}
              <h2 className="text-xl font-bold">
                The Rise of the Home Office That Actually Works
              </h2>

              <p className="text-gray-500">
                A spare room with a desk pushed into a corner is not
                the same as a properly planned workspace. Smart{" "}
                <strong>Flexible Home Design</strong> accounts for
                natural light, a door that closes for calls, and enough
                separation from the rest of the home that work does not
                bleed into every other part of daily life.
              </p>

              {/* Section 2 */}
              <h2 className="text-xl font-bold">
                Wellness as Part of the Layout, Not an Afterthought
              </h2>

              <p className="text-gray-500">
                Wellness used to mean a gym membership somewhere
                outside the home. Increasingly, it means a quiet
                corner for a morning routine, a balcony that gets used
                for fresh air, or a layout that simply allows for
                stillness without needing to leave the house. Designing{" "}
                <strong>Multi-Purpose Rooms</strong> depends heavily
                on how a home is planned, not on the amenities list
                around it.
              </p>

              {/* Section 3 */}
              <h2 className="text-xl font-bold">
                Hosting Without Needing a Separate House for It
              </h2>

              <p className="text-gray-500">
                Buyers still want to host family and friends
                comfortably, but the traditional formal living room
                sitting empty most days is losing appeal. What works
                better in a{" "}
                <a
                  href="https://infiniumrealty.com/"
                  className="font-bold underline"
                >
                  Multi-Functional Home
                </a>{" "}
                is flexible space—a dining and living area that
                expands naturally when needed and shrinks back into
                everyday use the rest of the time.
              </p>

              {/* Section 4 */}
              <h2 className="text-xl font-bold">
                Balconies and Outdoor Space as Extensions of the Home
              </h2>

              <p className="text-gray-500">
                A well-placed balcony does more work than people
                expect: extra room for a plant collection, a spot for
                morning coffee, or overflow seating when hosting. It
                is one of the simplest ways{" "}
                <strong>Flexible Home Design</strong> stretches beyond
                its floor plan without adding square footage.
              </p>

              {/* Section 5 */}
              <h2 className="text-xl font-bold">
                Designing for Change, Not Just for Today
              </h2>

              <p className="text-gray-500">
                Family needs shift—a home office might later become
                a nursery, and a guest room might become a study.{" "}
                <strong>Multi-Purpose Rooms</strong> built with
                room-usage flexibility age far better than layouts
                built around a single fixed purpose for every space.
              </p>

              {/* Section 6 */}
              <h2 className="text-xl font-bold">
                Why This Is Harder Than It Sounds
              </h2>

              <p className="text-gray-500">
                Designing a{" "}
                <a
                  href="https://infiniumrealty.com/"
                  className="font-bold underline"
                >
                  Multi-Functional Home
                </a>{" "}
                is not about adding more rooms; it is about making
                fewer rooms work harder without feeling cramped or
                compromised. That balance depends on decisions made
                at the planning stage, not adjustments made after
                the fact.
              </p>

              {/* Section 7 */}
              <h2 className="text-xl font-bold">
                How Infinium Designs Around This
              </h2>

              <p className="text-gray-500">
                <a
                  href="https://infiniumrealty.com/"
                  className="font-bold underline"
                >
                  Infinium
                </a>{" "}
                plans layouts with this shift in mind—creating spaces
                that can genuinely adapt to work, rest, and hosting
                without forcing residents to choose one purpose over
                another. It reflects a core principle at{" "}
                <strong>Infinium</strong>: a home should support the
                different lives happening inside it, driven by
                intelligent <strong>Flexible Home Design</strong>{" "}
                rather than limiting homeowners to a single fixed
                layout.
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
