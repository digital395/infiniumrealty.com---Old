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
          Design Trends Buyers Are Asking For in 2026 | Infinium Realty
        </title>

        <meta
          name="description"
          content="What are homebuyers actually asking for in 2026? A look at the design trends showing up in real conversations, not just design blogs."
        />

        <meta
          property="og:title"
          content="Design Trends Buyers Are Asking For in 2026 | Infinium Realty"
        />

        <meta
          property="og:description"
          content="What are homebuyers actually asking for in 2026? A look at the design trends showing up in real conversations, not just design blogs."
        />

        <meta
          property="og:image"
          content="/images/blogs/aug/design990x500.webp"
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
            Design Trends Buyers Are Asking For in 2026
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
                Design Trends Buyers Are Asking For in 2026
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
                20th  August 2026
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
                  src="/images/blogs/aug/design990x500.webp"
                  fill
                  alt="Design Trends Buyers Are Asking For in 2026"
                  className="object-contain object-right"
                />

              </div>

              {/* Introduction */}
              <p className="text-gray-500">

                <span className="text-8xl text-black">S</span>it through
                enough site visits and you start noticing patterns. Buyers
                today aren't asking for chandeliers and marble everything
                anymore. They're asking sharper, more specific questions. Where
                does the sun hit in the afternoon? Is there a spot for a home
                office? Can the balcony actually fit a small table and two
                chairs, or is it decorative only?

              </p>

              <p className="text-gray-500">
                Here's what's actually coming up, over and over, in 2026.
              </p>

              {/* Section 1 */}
              <p className="text-gray-500 font-bold">
                Multi-functional rooms, not extra rooms
              </p>

              <p className="text-gray-500">

                Nobody wants a formal living room that sits empty 350 days a
                year. What buyers want now is one room that flexes, a study
                that becomes a guest room, a balcony nook that works as a
                reading corner and a video call spot. Space that adapts is worth
                more than space that just exists.

              </p>

              {/* Section 2 */}
              <p className="text-gray-500 font-bold">
                Natural materials, quietly done
              </p>

              <p className="text-gray-500">

                Wood tones, stone textures, exposed brick accents, these keep
                showing up, but not loudly. Nobody wants a home that screams
                "design statement." They want warmth without trying too hard.
                It's less about following a trend and more about a home that
                feels calm to come back to at the end of the day.

              </p>

              {/* Section 3 */}
              <p className="text-gray-500 font-bold">
                Home offices that aren't an afterthought
              </p>

              <p className="text-gray-500">

                This one isn't going anywhere. Hybrid work stuck around, and
                buyers have stopped accepting a corner of the bedroom as a
                "workspace." They want a proper nook, good light, a door that
                closes if possible. It's become almost as important as a second
                bathroom in a lot of buyer conversations.

              </p>

              {/* Section 4 */}
              <p className="text-gray-500 font-bold">
                Balconies people can actually use
              </p>

              <p className="text-gray-500">

                For years, balconies in a lot of projects were an afterthought,
                barely wide enough to stand in. That's changing. Buyers are
                specifically asking whether a balcony can fit furniture,
                plants, maybe a small breakfast table. A usable outdoor space,
                even a small one, has become a genuine deciding factor.

              </p>

              {/* Section 5 */}
              <p className="text-gray-500 font-bold">
                Smart home basics, not gimmicks
              </p>

              <p className="text-gray-500">

                Nobody's asking for a voice-controlled toaster. What they do
                want is simpler: app-controlled lighting, video door phones,
                smart locks, maybe a security camera setup that doesn't need a
                separate installer visit. Practical convenience, not novelty.

              </p>

              {/* Section 6 */}
              <p className="text-gray-500 font-bold">
                Better ventilation and natural light
              </p>

              <p className="text-gray-500">

                This keeps coming up more than almost anything else.
                Cross-ventilated layouts, larger windows, homes that don't need
                the AC running all day just to feel comfortable. It's partly
                about energy bills, partly about just wanting a home that
                breathes.

              </p>

              {/* Section 7 */}
              <p className="text-gray-500 font-bold">
                Neutral palettes with room to personalize
              </p>

              <p className="text-gray-500">

                Buyers are steering away from bold, built-in color schemes.
                They want neutral bases, whites, greys, warm beiges, so they
                can bring in their own color through furniture and decor later.
                It gives a home longevity instead of locking buyers into
                someone else's design choices.

              </p>

              {/* Section 8 */}
              <p className="text-gray-500 font-bold">
                Storage that's actually planned, not squeezed in
              </p>

              <p className="text-gray-500">

                Walk-in wardrobes, utility rooms, proper kitchen storage, these
                aren't luxury tasks anymore, they're expectations. Buyers have
                gotten sharper about noticing when storage feels like it was
                designed in from the start versus added as an afterthought.

              </p>

              {/* Section 9 */}
              <p className="text-gray-500 font-bold">
                What this means if you're house-hunting
              </p>

              <p className="text-gray-500">

                If a project ticks most of these boxes, it's usually a sign the
                developer is actually listening to what people want to live in,
                not just what looks good in a brochure photo.

              </p>

              {/* Section 10 */}
              <p className="text-gray-500 font-bold">
                How Infinium is building for this
              </p>

              <p className="text-gray-500">

                Our newer projects are shaped directly around these shifts,
                flexible layouts, real usable balconies, dedicated workspace
                zones, and ventilation-first floor plans. Because a home should
                keep making sense five years from now, not just on move-in day.

              </p>

              <p className="text-gray-500">

                Come see how these design ideas show up in our current
                projects.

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