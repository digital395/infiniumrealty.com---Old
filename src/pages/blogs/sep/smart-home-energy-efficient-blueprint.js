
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
    "The Ultimate 2026 Smart Home & Energy Efficiency Blueprint";

  const description =
    "Discover essential Smart Home and Home Automation upgrades for 2026. Learn how Infinium builds Energy Efficient Homes designed for long-term savings.";

  return (
    <main className={`min-h-screen ${inter.className}`}>
      <Head>
        <title>
          Smart Home Blueprint 2026: Energy Efficient Homes | Infinium
        </title>

        <meta name="description" content={description} />

        <link
          rel="canonical"
          href="https://infiniumrealty.com/blog/smart-home-energy-efficient-blueprint-2026"
        />

        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta
          property="og:image"
          content="https://infiniumrealty.com/images/blogs/sep/Blog-01.webp"
        />
        <meta
          property="og:url"
          content="https://infiniumrealty.com/blog/smart-home-energy-efficient-blueprint-2026"
        />
        <meta property="og:type" content="article" />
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
              <h1 className="text-left text-3xl">
                {title}
              </h1>

              {/* Date / Author */}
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
                  src="/images/blogs/sep/Blog-01.webp"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  alt="The Ultimate 2026 Smart Home and Energy Efficiency Blueprint"
                  className="object-contain object-center"
                />
              </div>

              {/* Introduction */}
              <p className="text-gray-500">
                Walk into most new apartments today and you will
                still find the same light switches your grandparents
                used. That is changing fast, and buyers are starting
                to ask for more than granite countertops and modular
                kitchens. Here is what actually matters when choosing
                upgrades for a{" "}
                <strong>Smart Home</strong> in 2026—not just what
                sounds impressive on a sales brochure.
              </p>

              {/* Section 1 */}
              <h2 className="text-xl font-bold">
                High-ROI Features for an Energy Efficient Home
              </h2>

              <p className="text-gray-500">
                Solar-ready wiring and rooftop provisions are the
                single biggest energy decisions a homeowner can make
                to create an{" "}
                <a
                  href="https://infiniumrealty.com/"
                  className="font-bold underline"
                >
                  Energy Efficient Home
                </a>
                , and they need to happen before possession, not
                after. Retrofitting solar on an occupied building is
                expensive and messy. If a project offers this from
                the design stage, that is worth noticing.
              </p>

              <p className="text-gray-500">
                Smart water heaters that learn your usage pattern
                cut electricity bills more than people expect. A
                heater that knows your family showers between 6:00
                AM and 8:00 AM does not need to stay hot all day.
                Additionally, LED lighting with motion sensors in
                common areas, staircases, and parking is now standard
                in well-planned projects. It sounds small, but across
                a whole building, it builds a truly{" "}
                <strong>Energy Efficient Home</strong> with real
                savings on monthly maintenance charges.
              </p>

              {/* Section 2 */}
              <h2 className="text-xl font-bold">
                Practical Home Automation That Makes Life Easier
              </h2>

              <p className="text-gray-500">
                Forget the gimmicks. The{" "}
                <strong>Home Automation</strong> features that get
                used daily are simple ones. When implemented properly,
                effective <strong>Home Automation</strong> seamlessly
                integrates into your daily routines without adding
                unnecessary complexity.
              </p>

              {/* Subsection */}
              <h3 className="text-lg font-bold">
                App-Controlled Door Locks
              </h3>

              <p className="text-gray-500">
                With smart <strong>Home Automation</strong> door
                locks, there is no more calling home to check if you
                locked up. Control and monitor your doors remotely
                with total peace of mind.
              </p>

              <h3 className="text-lg font-bold">
                Video Door Phones
              </h3>

              <p className="text-gray-500">
                Connected to your mobile device, smart video door
                phones extend your{" "}
                <a
                  href="https://infiniumrealty.com/"
                  className="font-bold underline"
                >
                  Home Automation
                </a>{" "}
                system to let you see and speak to whoever is at the
                door even when you are at work.
              </p>

              <h3 className="text-lg font-bold">
                Smart Plugs
              </h3>

              <p className="text-gray-500">
                Essential to any modern <strong>Smart Home</strong>,
                smart plugs let you switch off heavy appliances like
                geysers or irons directly from your phone if you
                leave home in a hurry.
              </p>

              <h3 className="text-lg font-bold">
                Connected Main Gates
              </h3>

              <p className="text-gray-500">
                Video-controlled main gates for the community,
                connected to a single residents&apos; app, combine
                community security with smart{" "}
                <strong>Home Automation</strong> to reduce dependence
                on physical security registers and speed up visitor
                entry.
              </p>

              {/* Section 3 */}
              <h2 className="text-xl font-bold">
                Built-In Innovation: The Infinium Standard
              </h2>

              <p className="text-gray-500">
                At{" "}
                <a
                  href="https://infiniumrealty.com/"
                  className="font-bold underline"
                >
                  Infinium
                </a>
                , these <strong>Smart Home</strong> upgrades are not
                add-ons bolted on at the end—they are part of how an{" "}
                <strong>Infinium</strong> home is planned from day
                one.
              </p>

              <p className="text-gray-500">
                Wiring for <strong>Home Automation</strong> is built
                directly into the structure of every{" "}
                <strong>Infinium</strong> property. Solar provisioning
                is part of the initial terrace design, not an
                afterthought, ensuring every build functions as an{" "}
                <strong>Energy Efficient Home</strong>. Common area
                lighting, water heating systems, and access control
                are all chosen with long-term running costs in mind,
                not just installation costs.
              </p>

              <p className="text-gray-500">
                Most buyers do not think about electricity bills,
                water heating costs, or maintenance overheads until
                after they move in. A well-designed{" "}
                <strong>Smart Home</strong> by{" "}
                <a
                  href="https://infiniumrealty.com/"
                  className="font-bold underline"
                >
                  Infinium
                </a>{" "}
                does that thinking for you from day one.
              </p>

              {/* Section 4 */}
              <h2 className="text-xl font-bold">
                The Future of Residential Real Estate in 2026
              </h2>

              <p className="text-gray-500">
                Homebuyers today are far more informed than they
                were even three years ago. They evaluate builders
                like <strong>Infinium</strong> on solar readiness
                and <strong>Home Automation</strong> the same way
                they used to compare floor plans and standard
                amenities.
              </p>

              <p className="text-gray-500">
                An <strong>Energy Efficient Home</strong> that is
                smart by design—rather than by retrofit—holds its
                value better and costs significantly less to live
                in over time. That is the real definition of a{" "}
                <strong>Smart Home</strong>: not gadgets for the
                sake of gadgets, but an{" "}
                <a
                  href="https://infiniumrealty.com/"
                  className="font-bold underline"
                >
                  Infinium
                </a>{" "}
                home built to think ahead so you don&apos;t have to.
              </p>

              {/* Explore More */}
              <div className="flex flex-col gap-3 pt-4">
                <h2 className="text-xl font-bold">
                  Explore More with Infinium
                </h2>

                <p className="text-gray-500">
                  Discover residential projects designed around
                  modern lifestyles with Infinium Realty.
                </p>

                <Link
                  href="/"
                  className="primary-btn px-6 py-2 rounded-md w-fit"
                >
                  Explore Projects &gt;&gt;
                </Link>
              </div>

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
