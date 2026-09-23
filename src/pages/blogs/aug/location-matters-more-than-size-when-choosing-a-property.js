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
  return (
    <main className={`min-h-screen ${inter.className}`}>
      <Head>
        <title>
          Location Matters More Than Size When Choosing a Property | Infinium
          Realty
        </title>

        <meta
          name="description"
          content="Bigger isn't always better. Here's why location beats square footage almost every time, and what to actually look for before you buy."
        />

        <meta
          property="og:title"
          content="Location Matters More Than Size When Choosing a Property | Infinium Realty"
        />

        <meta
          property="og:description"
          content="Bigger isn't always better. Here's why location beats square footage almost every time, and what to actually look for before you buy."
        />

        <meta
          property="og:image"
          content="/images/blogs/aug/location990x500.webp"
        />
      </Head>

      <Header />

      {/* Breadcrumb */}
      <section className="flex flex-col gap-2 container mx-auto pt-12 blue-text">
        <div className="flex gap-4 items-center justify-center px-4">
          <Link className="underline" href="/">
            Home
          </Link>

          <span>&gt;</span>

          <Link className="underline" href="/blogs">
            Blogs
          </Link>

          <span>&gt;</span>

          <span className="text-gray-400">
            Location Matters More Than Size When Choosing a Property
          </span>
        </div>
      </section>

      {/* Blog Content */}
      <section className="container mx-auto px-4 py-14">
        <div className="flex flex-col gap-12 justify-start items-center">
          <div className="grid gap-12 w-full">

            <div className="relative flex flex-col gap-6 items-start justify-center lg:w-2/3 mx-auto">

              {/* Blog Title */}
              <h1 className="text-left text-3xl">
                Location Matters More Than Size When Choosing a Property
              </h1>

              {/* Date / Author */}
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
                    width={12}
                    height={12}
                    alt="Author"
                  />
                </span>

                <span>
                  By - Infinium
                </span>

              </div>

              {/* Blog Image */}
              <div className="relative min-h-[300px] lg:min-h-[500px] w-full mx-auto">

                <Image
                  src="/images/blogs/aug/location990x500.webp"
                  fill
                  alt="Location Matters More Than Size When Choosing a Property"
                  className="object-contain object-right"
                />

              </div>

              {/* Introduction */}
              <p className="text-gray-500">

                <span className="text-8xl text-black">E</span>veryone walks
                into a site visit asking the same question. How many square
                feet? It's the first number people fixate on, and honestly, the
                least useful one on its own. A 1,400 sq ft home in the wrong
                pocket of the city will cost you more in commute time, resale
                headaches, and daily frustration than a slightly smaller home
                fifteen minutes from everything you need.

              </p>

              <p className="text-gray-500">
                Size is easy to measure. Location takes more thought. That's
                exactly why it matters more.
              </p>

              {/* Section 1 */}
              <p className="text-gray-500 font-bold">
                What "good location" actually means
              </p>

              <p className="text-gray-500">

                It's not just "close to the city." That's too vague to be
                useful. A good location means your commute to work doesn't eat
                two hours of your day. It means there's a decent school within
                reasonable distance if you have kids, or plan to. It means a
                hospital isn't 40 minutes away on a bad traffic day. Grocery
                stores, pharmacies, a functioning bus or metro line nearby,
                these things add up to something you feel every single day,
                not just on the day you move in.

              </p>

              <p className="text-gray-500">

                Square footage gives you a spacious living room. Location gives
                you a livable life.

              </p>

              {/* Section 2 */}
              <p className="text-gray-500 font-bold">
                Resale value follows infrastructure, not size
              </p>

              <p className="text-gray-500">

                Here's something a lot of first-time buyers miss. Property
                values in well-connected, developing areas tend to climb faster
                than values in larger homes stuck in stagnant neighborhoods.
                Roads get built. Metro lines extend. IT corridors expand
                outward. When that happens near your property, your investment
                grows with it, even if your home itself didn't get any bigger.

              </p>

              <p className="text-gray-500">

                A smaller home in a growth corridor, more often than not,
                outperforms a larger home in a location that isn't going
                anywhere.

              </p>

              {/* Section 3 */}
              <p className="text-gray-500 font-bold">
                Connectivity is worth more than an extra bedroom
              </p>

              <p className="text-gray-500">

                Ask yourself honestly: would you rather have an extra 200 sq
                ft, or save 45 minutes every single day getting to work? Over a
                year, that's roughly 180 hours back. Over ten years, that's an
                absurd amount of your life not spent stuck in traffic.

              </p>

              <p className="text-gray-500">

                This is the trade-off people don't think through until they're
                already living it.

              </p>

              {/* Section 4 */}
              <p className="text-gray-500 font-bold">
                Future development changes everything
              </p>

              <p className="text-gray-500">

                Look at what's planned around a property, not just what's
                already there. Upcoming metro corridors, IT parks, ring roads,
                these are the things that quietly decide whether your property's
                value doubles in eight years or stays flat. A plot in an "up and
                coming" area today can be significantly more valuable than an
                established but saturated one, purely because there's still
                room to grow.

              </p>

              <p className="text-gray-500">

                Developers know this. Smart buyers are starting to know it too.

              </p>

              {/* Section 5 */}
              <p className="text-gray-500 font-bold">
                Size still matters, just not first
              </p>

              <p className="text-gray-500">

                None of this means square footage is irrelevant. If you have a
                large family, or you just want more room to spread out, size
                absolutely factors into the decision. But it should be the
                second question, not the first. Find the right location, then
                figure out how much space you actually need within it, not the
                other way around.

              </p>

              {/* Section 6 */}
              <p className="text-gray-500 font-bold">
                How Infinium thinks about this
              </p>

              <p className="text-gray-500">

                Every Infinium project starts with a location study before a
                single floor plan gets drawn. Connectivity, upcoming
                infrastructure, proximity to schools and workplaces, all of it
                gets weighed before we decide where to build. Because we'd
                rather hand you a home that appreciates in value and makes your
                daily life easier, not just one that looks big on paper.

              </p>

              <p className="text-gray-500">

                Talk to our team about our current locations and what's coming
                up around them in the next few years.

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