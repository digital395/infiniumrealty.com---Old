// pages/infinium.js
import Head from "next/head";
import Image from "next/image";
import { useState } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import InfiniteCarousel from "../components/InfiniteCarousel";
import { Roboto } from "next/font/google";

const inter = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
});

// Video with preview component
function VideoWithPreview() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="w-full md:w-7/12">
      <div className="relative w-full pt-[50.25%]">
        {/* 16:9 */}
        {!isPlaying ? (
          <div
            className="absolute inset-0 w-full h-full cursor-pointer"
            onClick={() => setIsPlaying(true)}
          >
            <img
              src="/images/infinium/Comp 11550.jpg"
              alt="Video Preview"
              className="w-full h-full object-cover rounded-lg"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 md:h-16 md:w-16 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        ) : (
          <iframe
            className="absolute inset-0 w-full h-full rounded-lg"
            src="https://www.youtube.com/embed/n-E18wJGFNE?autoplay=1"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
    </div>
  );
}

export default function Infinium() {
  return (
    <>
      <Head>
        <title>Infinium Page</title>
        <meta name="description" content="Welcome to Infinium project" />
      </Head>

      <main
        className={`w-full min-h-screen bg-no-repeat bg-cover bg-center sm:bg-[length:100%_auto] md:bg-cover ${inter.className}`}
        style={{
          backgroundImage: "url('/images/infinium/Frame 1618873477-bg.png')",
        }}
      >
        {/* Page Content */}

        <Header />

        {/* HERO SECTION */}
        <section className="relative w-full h-[25vh] sm:h-screen">
          {/* Desktop */}
          <div className="hidden md:block relative w-full h-full">
            <Image
              src="/images/infinium/hero-section.jpg"
              alt="Infinihome Hero"
              fill
              className="object-cover"
              quality={100}
              priority
            />
          </div>
          {/* Mobile */}
          <div className="block md:hidden relative w-full h-full">
            <Image
              src="/images/infinium/hero-section.jpg"
              alt="Infinihome Hero Mobile"
              fill
              className="object-cover"
              quality={100}
              priority
            />
          </div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/30"></div>

          {/* Text */}
          <div className="absolute inset-0 flex items-center justify-left text-white px-4">
            <div
              className="
      text-center 
      md:text-left 
      md:absolute md:left-20 md:top-2/3 md:-translate-y-1/2 
      mt-[100px] md:mt-0
    "
            >
              <h2 className="text-xl md:text-4xl md:tracking-widest md:mb-4 uppercase">
                Introducing the
              </h2>
              <h1 className="text-2xl sm:text-6xl md:text-[9rem] font-serif font-bold leading-tight">
                Infinihome
              </h1>
            </div>
          </div>
        </section>

        {/* Designed Section */}
        <section className="w-full bg-cover bg-center py-12 md:py-20 px-6 md:px-16">
          <div className="w-full md:w-10/12 mb-10 mx-auto">
            <h2 className="text-[28px] sm:text-[40px] md:text-[64px] lg:text-[80px] font-serif font-medium leading-[1.2] text-blue-950 text-center md:text-left">
              Thoughtfully Designed. Mindfully Built. Endlessly Yours.
            </h2>
          </div>

          <div className="flex flex-col md:flex-row items-start justify-center gap-8 max-w-[1200px] mx-auto">
            {/* Text */}
            <div className="w-full md:w-1/2 text-[#333]">
              <p className="text-base md:text-lg leading-relaxed mt-4 md:mt-12">
                At Infinium Developers, we believe that a home is more than a
                structure. It is a space where your life unfolds. That’s why we
                don’t just build homes. We craft Infinihomes.
                <br />
                <br />
                Whether it’s the warmth of sunlight across your dining area, the
                wide, welcoming balcony that invites conversation, or the small
                design touches that make everyday tasks feel effortless,
                Infinihomes are crafted for life in full bloom. Each Infinihome
                is a reflection of our deeper vision to enrich lifestyles
                through precision, purpose, and detail. These are homes designed
                not just for today, but for every version of your tomorrow.
              </p>
            </div>

            {/* Image */}
            <div className="w-full md:w-[506px] shrink-0">
              <img
                src="/images/infinium/a318a2242f.jpg"
                alt="Infinihome"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </section>

        {/* What Makes It Section */}
        <section className="flex flex-col md:flex-row">
          {/* Left Side */}
          <div className="w-full md:w-5/12 bg-blue-950 text-white px-6 md:px-12 py-12 md:py-24 flex flex-col justify-center">
            <h2 className="text-2xl md:text-4xl font-serif font-semibold mb-6 leading-snug">
              What Makes It an <br />
              Infinihome?
            </h2>
            <p className="text-sm md:text-base text-white/90 leading-relaxed">
              An Infinihome is our promise of enduring quality, intelligent
              planning, and soulful living. It is our way of saying that every
              square foot you inhabit has been reimagined to offer more. More
              space, more joy, more comfort.
            </p>
          </div>

          {/* Right Side - Video with preview */}
          <VideoWithPreview />
        </section>

        {/* Cards Carousel */}
        <InfiniteCarousel />

        <Footer />
      </main>
    </>
  );
}
