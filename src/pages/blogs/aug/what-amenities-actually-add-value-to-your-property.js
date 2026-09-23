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
          What Amenities Actually Add Value to Your Property | Infinium Realty
        </title>

        <meta
          name="description"
          content="Not all amenities are equal. Here's which ones genuinely add value to your property, and which ones are just there to look good in the brochure."
        />

        <meta
          property="og:title"
          content="What Amenities Actually Add Value to Your Property | Infinium Realty"
        />

        <meta
          property="og:description"
          content="Not all amenities are equal. Here's which ones genuinely add value to your property, and which ones are just there to look good in the brochure."
        />

        <meta
          property="og:image"
          content="/images/blogs/aug/what990x500.webp"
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
            What Amenities Actually Add Value to Your Property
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
                What Amenities Actually Add Value to Your Property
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
                 25th August 2026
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
                  src="/images/blogs/aug/what990x500.webp"
                  fill
                  alt="What Amenities Actually Add Value to Your Property"
                  className="object-contain object-right"
                />

              </div>

              {/* Introduction */}
              <p className="text-gray-500">

                <span className="text-8xl text-black">E</span>very project
                brochure lists amenities like it's a competition. Twelve,
                eighteen, twenty-something features, a lot of them barely used
                once the initial excitement wears off. So which ones actually
                matter, the kind that show up in resale conversations and daily
                life, not just marketing slides?

              </p>

              <p className="text-gray-500">
                Let's separate the two.
              </p>

              {/* Section 1 */}
              <p className="text-gray-500 font-bold">
                Security infrastructure, always
              </p>

              <p className="text-gray-500">

                This one isn't negotiable for most buyers anymore. Gated entry,
                CCTV coverage, visitor management systems, trained security
                staff, these directly affect how safe a family feels, and how
                easily a unit resells later. Buyers ask about this before
                almost anything else, and for good reason.

              </p>

              {/* Section 2 */}
              <p className="text-gray-500 font-bold">
                Power and water backup
              </p>

              <p className="text-gray-500">

                Sounds boring. Matters enormously. A project with reliable
                power backup and consistent water supply solves problems that
                show up every single day, not once a year. Ask anyone who's
                lived without either for a week during a bad monsoon season,
                this amenity quietly decides how livable a home actually is.

              </p>

              {/* Section 3 */}
              <p className="text-gray-500 font-bold">
                A well-maintained clubhouse, not just an existing one
              </p>

              <p className="text-gray-500">

                Having a clubhouse is one thing. Having one that's actually
                maintained, clean, and used is another. Buyers have gotten
                wiser about this, they ask about maintenance charges and who's
                responsible for upkeep, because an unused, poorly kept
                clubhouse is just dead space that inflates your monthly
                charges.

              </p>

              {/* Section 4 */}
              <p className="text-gray-500 font-bold">
                Children's play areas and green spaces
              </p>

              <p className="text-gray-500">

                For families, this ranks high, often higher than a gym or a
                pool. A safe, well-designed play area means kids have somewhere
                to be kids without parents worrying constantly. Green spaces,
                walking paths, and landscaped areas also do something less
                obvious, they make the whole property feel calmer, which
                matters for daily life more than people expect going in.

              </p>

              {/* Section 5 */}
              <p className="text-gray-500 font-bold">
                Parking that's actually sufficient
              </p>

              <p className="text-gray-500">

                This gets overlooked until it becomes a daily fight for a spot.
                Covered parking, enough space per unit, visitor parking that
                isn't an afterthought, these seem minor during a site visit and
                become a genuine source of frustration within a year if they're
                inadequate.

              </p>

              {/* Section 6 */}
              <p className="text-gray-500 font-bold">
                Gym and fitness spaces, used realistically
              </p>

              <p className="text-gray-500">

                A gym adds real value, but only if it's functional and
                reasonably equipped. An empty room with two treadmills doesn't
                count. Buyers are increasingly checking equipment quality and
                space, not just whether a gym exists on the amenity list.

              </p>

              {/* Section 7 */}
              <p className="text-gray-500 font-bold">
                Connectivity within the community
              </p>

              <p className="text-gray-500">

                Good internal roads, proper lighting, wide walkways, this stuff
                rarely makes it to the highlight reel of a brochure, but it's
                exactly the kind of thing residents notice and appreciate every
                day, and complain loudly about when it's missing.

              </p>

              {/* Section 8 */}
              <p className="text-gray-500 font-bold">
                Amenities that inflate cost without adding value
              </p>

              <p className="text-gray-500">

                Not everything on a long list is worth paying for. A rarely
                used banquet hall, an overly elaborate lobby, decorative water
                features that need constant upkeep, these often just push up
                maintenance charges without meaningfully improving daily life.
                It's worth asking what the actual usage and upkeep cost looks
                like before being impressed by the length of a list.

              </p>

              {/* Section 9 */}
              <p className="text-gray-500 font-bold">
                A simple way to evaluate any amenity
              </p>

              <p className="text-gray-500">

                Ask one question. Will I or my family actually use this every
                week, or is it mostly there to look good in a photo? That
                single filter cuts through most of the noise.

              </p>

              {/* Section 10 */}
              <p className="text-gray-500 font-bold">
                How Infinium approaches this
              </p>

              <p className="text-gray-500">

                We build amenities around how people actually live day to day,
                not around how long a list looks on paper. Security, backup
                power, usable green spaces, and genuinely maintained common
                areas come first, always.

              </p>

              <p className="text-gray-500">

                Come see how our amenities are designed to add real, lasting
                value, not just brochure appeal.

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