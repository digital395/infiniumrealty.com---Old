import { Roboto } from "next/font/google";
import Head from "next/head";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import TopHeader from "@/components/top-header";
import Header from "@/components/header";
import HomeAbout from "@/components/home-about";
import Seperator from "@/components/seperator";
import MisiionVision from "@/components/misiion-vision";
import Footer from "@/components/footer";
import Link from "next/link";
import Image from "next/image";
import Whatsapp from "@/components/whatsapp";

const inter = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
});

export default function Teams() {
  return (
    <main className={`min-h-screen ${inter.className}`}>
      <Head>
        <title>Team | Top Real Estate Company in Coimbatore |</title>
        <meta
          name="description"
          content="Our team is composed of esteemed professionals with extensive experience in the industry."
        />
        <meta
          property="og:title"
          content="Team | Top Real Estate Company in Coimbatore |"
        />
        <meta
          property="og:description"
          content="Our team is composed of esteemed professionals with extensive experience in the industry."
        />
        <meta property="og:image" content="/images/infinium-logo.png" />
      </Head>
      {/* <TopHeader /> */}
      <Header />
      <section className="flex flex-col gap-2 container mx-auto pt-12 blue-text">
        <h1 className="text-center text-xl">Team</h1>
        <div className="flex gap-2 items-center justify-center text-xs">
          <Link className="underline" href={"/"}>
            Home
          </Link>{" "}
          &gt; <span className="text-gray-400">Team</span>
        </div>
      </section>

      <section className="flex justify-center container mx-auto">
        <div
          id="management-team"
          className=" grid grid-cols-1 lg:grid-cols-2 items-start justify-center py-12 px-4 gap-12 max-w-7xl relative"
        >
          <div className="flex flex-col items-center gap-4 bg-white">
            <div className="flex justify-center items-center w-80 h-80 overflow-hidden rounded-full">
              <Image
                src="/images/senthil-kumar.jpeg"
                width={256}
                height={256}
                quality={100}
                className="object-cover w-full h-full"
              />
            </div>

            <div className="flex flex-col items-center">
              <p className="text-3xl text-[#b28350] font-medium">
                Mr. D. Senthil Kumar
              </p>
              <p className="text-lg text-black">Managing Director</p>
            </div>

            <p className="text-base text-gray-600 text-justify">
              Hailing from Pollachi, Mr. D. Senthil Kumar began his
              entrepreneurial journey soon after engineering. With successful
              ventures in leather, steel, IT and real estate, he built his IT
              firm into one of Wipro Infotech’s top partners in India. Over the
              last 15 years, he has delivered nearly 1,000 homes across 20
              projects, covering 16.5 lakhs sq.ft. A visionary leader and an
              avid golfer, he brings versatility, innovation and focus to every
              Infinihome.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 bg-white">
            <div className="flex justify-center items-center w-80 h-80 overflow-hidden rounded-full">
              <Image
                src="/images/karthikeyan.jpeg"
                width={756}
                height={556}
                quality={100}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="flex flex-col items-center row-span-1">
              <p className="text-3xl text-[#b28350] font-medium">
                Mr. Karthikeyan P K
              </p>
              <p className="text-lg text-black">Director </p>
            </div>
            <p className="text-base text-gray-600 row-span-2 text-justify">
              With over 8 years experience at Wipro Infotech in global sales and
              operations, Mr. P. K. Karthikeyan entered real estate 15 years
              ago. Since then, he has led 20+ projects right from acquisition,
              legal, liaison, operations until delivery and managing a team of
              over 200 people across departments. A passionate traveller,
              cinephile and foodie, he brings people and process together with
              ease.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 bg-white">
            <div className="flex justify-center items-center w-80 h-80 overflow-hidden rounded-full">
              <Image
                src="/images/nagadev.jpeg"
                width={450}
                height={450}
                quality={100}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="flex flex-col items-center row-span-1">
              <p className="text-3xl text-[#b28350] font-medium">
                Mrs. P. G. Nagadevi
              </p>
              <p className="text-lg text-black">Director - Engineering</p>
            </div>
            <p className="text-base text-gray-600 row-span-2 text-justify">
              A Civil Engineering expert with over 20 years of experience, Mrs.
              P. G. Nagadevi has delivered 50+ lakh sq.ft. and over 4,000 homes
              for reputed developers. Her focus on precision, cost optimization
              and timely execution makes her the backbone of Infinium’s
              engineering excellence. She also consults on large-scale
              developments and enjoys cooking and gardening in her leisure time.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 bg-white">
            <div className="flex justify-center items-center w-80 h-80 overflow-hidden rounded-full">
              <Image
                src="/images/adharsh-gukan.jpeg"
                width={256}
                height={256}
                quality={100}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="flex flex-col items-center row-span-1">
              <p className="text-3xl text-[#b28350] font-medium">
                Mr. Adharsh Gukan
              </p>
              <p className="text-lg text-black">Vice President</p>
            </div>
            <p className="text-base text-gray-600 row-span-2 text-justify">
              An alumnus of IIM Ahmedabad, Mr. Adharsh Gukan began his career
              with Tata Administrative Services, working in startups across
              industries such as steel, retail, automotive and eCommerce. A
              marathoner and startup enthusiast, he brings fresh perspective and
              strategic vision to Infinium’s growth.
            </p>
          </div>
        </div>
      </section>

      <Seperator />
      <MisiionVision showBoth={1} />
      <Seperator />
      <Footer />
      <Whatsapp />
    </main>
  );
}
