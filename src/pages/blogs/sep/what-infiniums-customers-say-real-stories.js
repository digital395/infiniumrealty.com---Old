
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
    "What Infinium’s Customers Say: Real Stories Behind the Reviews";

  const description =
    "Explore genuine Homeowner Reviews and see how Infinium delivers an exceptional Customer Experience from booking to long after handover.";

  return (
    <main className={`min-h-screen ${inter.className}`}>
      <Head>
        <title>
          What Infinium’s Customers Say: Real Stories Behind the Reviews
        </title>

        <meta name="description" content={description} />

        <meta
          name="keywords"
          content="Customer, Homeowner Reviews, Customer Experience, Infinium"
        />

        <link
          rel="canonical"
          href="https://infiniumrealty.com/blog/what-infiniums-customers-say-real-stories"
        />

        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />

        <meta
          property="og:url"
          content="https://infiniumrealty.com/blog/what-infiniums-customers-say-real-stories"
        />

        <meta
          property="og:image"
          content="https://infiniumrealty.com/images/blogs/sep/Blog-04.webp"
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

                <span>20th September 2026</span>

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
                  src="/images/blogs/sep/Blog-04.webp"
                  alt="What Infinium’s Customers Say: Real Stories Behind the Reviews"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-contain object-center"
                />
              </div>

              {/* Introduction */}
              <p className="text-gray-500">
                Star ratings and short reviews rarely tell the full
                story of why a homeowner chose a builder and stayed
                satisfied years after moving in. The real story usually
                shows up in the details buyers mention when they are
                not just leaving a rating, but actually explaining their{" "}
                <strong>Customer Experience</strong>.
              </p>

              {/* Section 1 */}
              <h2 className="text-xl font-bold">
                What Comes Up Most Often
              </h2>

              <p className="text-gray-500">
                When reading authentic{" "}
                <a
                  href="https://infiniumrealty.com/"
                  className="font-bold underline"
                >
                  Homeowner Reviews
                </a>
                , people consistently mention two things before anything
                else: transparency during the buying process and how
                responsive the team stayed after handover. Neither of
                these shows up clearly in a star rating, but both are
                what actually shape whether a{" "}
                <strong>Customer</strong> recommends a builder to a
                friend or family member.
              </p>

              {/* Section 2 */}
              <h2 className="text-xl font-bold">
                The Buying Process, From the Buyer’s Side
              </h2>

              <p className="text-gray-500">
                Several <strong>Customer</strong> accounts describe a
                process where documentation, approvals, and payment
                schedules were laid out clearly from the start, without
                the back-and-forth confusion that buyers often expect
                from a real estate purchase. That clarity during booking
                tends to set the tone for how much a buyer trusts
                everything that follows, creating a positive overall{" "}
                <strong>Customer Experience</strong>.
              </p>

              {/* Section 3 */}
              <h2 className="text-xl font-bold">
                Life After Possession
              </h2>

              <p className="text-gray-500">
                The stories that carry the most weight in{" "}
                <a
                  href="https://infiniumrealty.com/"
                  className="font-bold underline"
                >
                  Homeowner Reviews
                </a>{" "}
                are usually the ones about what happened after the keys
                were handed over. Homeowners talk about maintenance
                requests being addressed, questions being answered
                without having to chase anyone down, and a general
                sense that the relationship did not end at registration.
              </p>

              {/* Section 4 */}
              <h2 className="text-xl font-bold">
                Why This Matters More Than It Seems
              </h2>

              <p className="text-gray-500">
                A home is one of the largest purchases most people make,
                and the anxiety around that purchase does not disappear
                at possession. A <strong>Customer</strong> who feels
                supported through unexpected issues, even small ones,
                tends to describe their <strong>Customer Experience</strong>{" "}
                far more positively than the price or the amenities
                alone would suggest.
              </p>

              {/* Section 5 */}
              <h2 className="text-xl font-bold">
                Community, Not Just Customers
              </h2>

              <p className="text-gray-500">
                A recurring theme in{" "}
                <a
                  href="https://infiniumrealty.com/"
                  className="font-bold underline"
                >
                  Homeowner Reviews
                </a>{" "}
                is a genuine sense of neighbourhood, not just a
                collection of individually satisfied buyers. Shared
                spaces being used, neighbours who know each other, and
                a development that feels lived in rather than just
                occupied—this comes up again and again in how every{" "}
                <strong>Customer</strong> describes their home.
              </p>

              {/* Section 6 */}
              <h2 className="text-xl font-bold">
                What This Tells Infinium
              </h2>

              <p className="text-gray-500">
                For{" "}
                <a
                  href="https://infiniumrealty.com/"
                  className="font-bold underline"
                >
                  Infinium
                </a>
                , reviews are less about proving a point and more about
                a feedback loop. The details every{" "}
                <strong>Customer</strong> chooses to mention,
                unprompted, are the clearest signal of what is actually
                working and what still needs attention.
              </p>

              {/* Section 7 */}
              <h2 className="text-xl font-bold">
                How Infinium Approaches This
              </h2>

              <p className="text-gray-500">
                <a
                  href="https://infiniumrealty.com/"
                  className="font-bold underline"
                >
                  Infinium
                </a>{" "}
                treats <strong>Customer</strong> feedback as an ongoing
                conversation rather than a closed file after handover.
                The consistency in what{" "}
                <strong>Homeowner Reviews</strong> describe—clear
                process, responsive support, and a genuine sense of
                community—reflects a deliberate approach to the entire{" "}
                <strong>Customer Experience</strong>, not just the sale
                itself.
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
