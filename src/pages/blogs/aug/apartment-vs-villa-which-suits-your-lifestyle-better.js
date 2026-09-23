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
          Apartment vs Villa: Which Suits Your Lifestyle Better? | Infinium
          Realty
        </title>

        <meta
          name="description"
          content="Apartment or villa — which one actually fits how you live? A practical, no-fluff comparison to help you decide, from the team at Infinium Developers."
        />

        <meta
          property="og:title"
          content="Apartment vs Villa: Which Suits Your Lifestyle Better? | Infinium Realty"
        />

        <meta
          property="og:description"
          content="Apartment or villa — which one actually fits how you live? A practical, no-fluff comparison to help you decide, from the team at Infinium Developers."
        />

        <meta
          property="og:image"
          content="/images/blogs/aug/apartment990x50.webp"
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
            Apartment vs Villa: Which Suits Your Lifestyle Better?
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
                Apartment vs Villa: Which Suits Your Lifestyle Better?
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
                 10th August 2026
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
                  src="/images/blogs/aug/apartment990x50.webp"
                  fill
                  alt="Apartment vs Villa: Which Suits Your Lifestyle Better?"
                  className="object-contain object-right"
                />
              </div>

              {/* Introduction */}
              <p className="text-gray-500">
                <span className="text-8xl text-black">S</span>o you're stuck
                between an apartment and a villa. Everyone has an opinion.
                Your parents want a villa because "that's a real house." Your
                friends swear by apartment living because someone else deals
                with the plumbing. Both are right, honestly. It just depends
                on who's living there.
              </p>

              <p className="text-gray-500">
                Let's cut through it.
              </p>

              {/* Section 1 */}
              <p className="text-gray-500 font-bold">
                Space is the obvious difference, but not the only one
              </p>

              <p className="text-gray-500">
                Villas give you room to breathe. A garden, maybe a terrace,
                walls you can knock down if you ever want to. No shared
                corridors, no adjusting your life around someone upstairs
                doing yoga at 6 AM. If you've got kids who need to run around,
                or you just want a home that feels entirely yours, a villa
                wins here. Easily.
              </p>

              <p className="text-gray-500">
                Apartments trade that space for convenience. Smaller
                footprint, sure. But you're not mowing a lawn every weekend
                either.
              </p>

              {/* Section 2 */}
              <p className="text-gray-500 font-bold">
                Maintenance: be honest with yourself
              </p>

              <p className="text-gray-500">
                Villas need upkeep. Painting, plumbing, the occasional termite
                scare, someone has to handle all of it, and that someone is
                usually you. If you enjoy that kind of hands-on ownership,
                great. If you'd rather call a helpline and move on with your
                day, an apartment complex with proper facility management is
                going to save you a lot of weekends.
              </p>

              <p className="text-gray-500">
                This one's less about money and more about how you actually
                want to spend your Sundays.
              </p>

              {/* Section 3 */}
              <p className="text-gray-500 font-bold">
                Security looks different in each
              </p>

              <p className="text-gray-500">
                Gated apartment communities usually come with round-the-clock
                security, CCTV, visitor logs, the whole setup. Villas can have
                this too, but only if the entire community is planned that way.
                A standalone villa in a random neighborhood? You're on your own
                for security, mostly.
              </p>

              {/* Section 4 */}
              <p className="text-gray-500 font-bold">
                What about the cost?
              </p>

              <p className="text-gray-500">
                Villas cost more. Land is expensive, and you're paying for land
                you don't share with anyone. Apartments spread that land cost
                across every unit in the building, which is why they're usually
                the more affordable entry point into a good location.
              </p>

              <p className="text-gray-500">
                But here's the thing people forget: resale value doesn't always
                follow price. A well-located apartment in a growing area can
                outperform a villa stuck somewhere with poor connectivity.
              </p>

              <p className="text-gray-500">
                Location does more heavy lifting than most buyers realize.
              </p>

              {/* Section 5 */}
              <p className="text-gray-500 font-bold">
                Lifestyle, not just budget, decides this
              </p>

              <p className="text-gray-500">
                Young professionals, especially ones who travel a lot for work,
                tend to lean towards apartments. Less to manage, better
                security when you're away for weeks, and usually closer to the
                city's business hubs.
              </p>

              <p className="text-gray-500">
                Families planning to stay put for 15, 20 years? Villas start
                making a lot more sense. Room to grow into. Privacy you don't
                get in a shared building. A garden your kids actually remember
                growing up in.
              </p>

              <p className="text-gray-500">
                There's no universally right answer here. Just the one that's
                right for how you actually live, not how you imagine you'll
                live someday.
              </p>

              {/* Section 6 */}
              <p className="text-gray-500 font-bold">
                A quick way to decide
              </p>

              <p className="text-gray-500">
                Ask yourself three things. Do you want space or convenience?
                Are you okay managing upkeep, or do you want someone else to
                handle it? And how long do you realistically plan to stay in
                this home?
              </p>

              <p className="text-gray-500">
                Your answers will point you in the right direction faster than
                any comparison chart.
              </p>

              {/* Section 7 */}
              <p className="text-gray-500 font-bold">
                What Infinium offers?
              </p>

              <p className="text-gray-500">
                We build both, because we know one size doesn't fit every
                family. Our apartment projects are designed for low-maintenance,
                secure, connected living. Our villa communities give you the
                space and privacy of a standalone home, without giving up on
                planned infrastructure and security.
              </p>

              <p className="text-gray-500">
                Not sure which fits you? Come talk to us. We'll walk you
                through both, no pressure, just an honest conversation about
                what actually works for your life.
              </p>

              <p className="text-gray-500">
                Explore apartment and villa options with Infinium Developers
                today.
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