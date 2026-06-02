import { Roboto } from "next/font/google";
import Head from "next/head";
import TopHeader from "@/components/top-header";
import Header from "@/components/header";
import Banner from "@/components/banner";
import HomeAbout from "@/components/home-about";
import Seperator from "@/components/seperator";
import MisiionVision from "@/components/misiion-vision";
import Projects from "@/components/projects";
import BrandSection from "@/components/brand-section";
import Services from "@/components/services";
import NewsMedia from "@/components/news-media";
import Blogs from "@/components/blogs";
import QueryForm from "@/components/query-form";
import Footer from "@/components/footer";
import Link from "next/link";
import Whatsapp from "@/components/whatsapp";

const inter = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
});

export default function Home() {
  return (
    <main className={`min-h-screen ${inter.className}`}>
      <Head>
        <title>Contact Us | Builders in Coimbatore | Infinium Realty</title>
        <meta
          name="description"
          content="Contact Infinium, Coimbatore's top real estate company, for expert assistance and exceptional investment returns"
        />
        <meta
          property="og:title"
          content="Contact Us | Builders in Coimbatore | Infinium Realty"
        />
        <meta
          property="og:description"
          content="Contact Infinium, Coimbatore's top real estate company, for expert assistance and exceptional investment returns"
        />
        <meta property="og:image" content="/images/mission.jpg" />
      </Head>
      {/* <TopHeader /> */}
      <Header />
      <section className="flex flex-col gap-2 container mx-auto pt-12 blue-text">
        <h1 className="text-center text-xl">Contact Us</h1>
        <div className="flex gap-4 items-center justify-center text-xs">
          <Link className="underline" href={"/"}>
            Home
          </Link>{" "}
          &gt; <span className="text-gray-400">Contact Us</span>
        </div>
      </section>
      <section className="flex flex-col px-4 py-12 justify-center container items-center mx-auto gap-12">
        <div className="flex flex-col justify-center items-center gap-12 ">
          <p className="lg:w-3/4 text-center">
            No. 1733/1, 2nd Floor, Trichy Rd,
            <br />
            Olympus, Ramanathapuram, <br className="lg:hidden" /> Coimbatore -
            641 045
          </p>
          <p className="lg:w-3/4 text-center items-center">
            <Link className="underline" href="mailto:sales@infiniumrealty.com">
              sales@infiniumrealty.com
            </Link>
            <br />
            <Link className="underline" href="tel:+919787010000">
              +91-97870-10000
            </Link>{" "}
            <br />
            <Link className="underline" href="tel:+9104223524400">
              0422-3524400{" "}
            </Link>
          </p>

          {/* ✅ WeCare Support Content */}
<p className="lg:w-2/3 text-center text-xs sm:text-sm lg:text-base leading-relaxed">
  For any <strong>Customer Support</strong>, <strong>Service Requests</strong> or{" "}
  <strong>Feedback</strong>, reach out to us at{" "}
  <Link
    href="mailto:wecare@infiniumrealty.com"
    className="underline font-medium"
  >
    wecare@infiniumrealty.com
  </Link>
  .
  <br />
  Our <strong>WeCare</strong> team will be happy to assist you promptly.
</p>

        </div>
      </section>

      <section className="w-full p-0 m-0">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.5388858135757!2d76.98539228139634!3d10.998135961225653!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8599a0cd5a595%3A0xac2c1426472feaa9!2sINFINIUM%20DEVELOPERS!5e0!3m2!1sen!2sin!4v1686158052522!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowfullscreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
      <QueryForm />
      <Footer />
      <Whatsapp />
    </main>
  );
}
