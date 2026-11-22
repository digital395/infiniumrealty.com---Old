import { Roboto } from "next/font/google";
import Head from "next/head";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import TopHeader from "@/components/top-header";
import Header from "@/components/header";
import Banner from "@/components/banner";
import HomeAbout from "@/components/home-about";
import Seperator from "@/components/seperator";
import MisiionVision from "@/components/misiion-vision";
import VideoSection from "@/components/VideoSection";
import Projects from "@/components/overview-project";
import BrandSection from "@/components/brand-section";
import Services from "@/components/services";
import NewsMedia from "@/components/news-media";
import VideoTestimonialsSection from "@/components/video-testimonials-section";
import Blogs from "@/components/blogs";
import QueryForm from "@/components/query-form";
import Footer from "@/components/footer";
import Whatsapp from "@/components/whatsapp";
import Popup from "reactjs-popup";
import Image from "next/image";
// import { Image } from 'lightbox.js-react';
import { useEffect, useState } from "react";
import Link from "next/link";
import Heroimage from "@/components/heroimage"; // ✅ import here

const inter = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
});

export default function Home() {
  const [percentage, setPercentage] = useState(-23);
  const [count, setCount] = useState(1);
  const [loading, setLoading] = useState(true);
  const [show, setShow] = useState(false);

useEffect(() => {
  const roadblockShown = localStorage.getItem("roadblockShown");

  if (!roadblockShown) {
    setShow(true);
    localStorage.setItem("roadblockShown", "true");
  }
}, []);
useEffect(() => {
  const lastShown = localStorage.getItem("roadblockLastShown");
  const now = Date.now();

  // 24 hours in milliseconds
  const twentyFourHours = 24 * 60 * 60 * 1000;

  if (!lastShown || now - Number(lastShown) >= twentyFourHours) {
    setShow(true);

    // Store the current time
    localStorage.setItem("roadblockLastShown", now.toString());
  }
}, []);

  // useEffect(() => {
  //   if (count > 0) {
  //     setLoading(false);
  //   }
  //   if (count % 2 === 0) {
  //     var t1 = setTimeout(() => {
  //       setPercentage(-23);
  //       setCount(count + 1);
  //     }, 1000);
  //   } else if (count % 2 === 1) {
  //     var t = setTimeout(() => {
  //       setPercentage(-202);
  //       setCount(count + 1);
  //     }, 1000);
  //   }
  //   return () => {
  //     clearTimeout(t);
  //     clearTimeout(t1);
  //   };
  // }, [percentage]);

  // useEffect(() => {
  //   if (!loading) {
  //     setShow(true);
  //   }
  // }, [loading]);
  return (
    <main className={`min-h-screen ${inter.className}`}>
      <Head>
        <title>Infinium Realty - Best Real Estate Company in Coimbatore</title>
        <meta
          name="description"
          content="Infinium Developers is a new-age real estate company in Coimbatore focused on building sustainable and vibrant spaces for residential purposes, specialized in Villas"
        />
        <meta
          property="og:title"
          content="Infinium Realty - Best Real Estate Company in Coimbatore"
        />
        <meta
          property="og:description"
          content="Infinium Developers is a new-age real estate company in Coimbatore focused on building sustainable and vibrant spaces for residential purposes, specialized in Villas"
        />
        <meta property="og:image" content="/images/mission.jpg" />
      </Head>
      {/*<Heroimage />*/}
      {/* <TopHeader /> */}
      <Header isSticky={0} />
      <Banner />
      {/* <HomeAbout /> */}
      {/* <Seperator /> */}
      <Services />
      <Seperator />
      <MisiionVision />
      <VideoSection />
      <Projects />
      <BrandSection />
      <VideoTestimonialsSection />

      <NewsMedia />
      {/* <Blogs /> */}
      <QueryForm />
      <Footer />
      <Whatsapp />
<Popup
  modal
  overlayStyle={{ background: "rgba(0,0,0,0.8)" }}
  closeOnDocumentClick
  open={show}
  onClose={() => setShow(false)}
>
  {(close) => (
    <>
      <button
        onClick={() => {
          setShow(false);
          close();
        }}
        className="text-xs text-white bg-[#B3814F] px-2 py-0.5 float-right rounded-t-md"
      >
        Close
      </button>

      {/* <Link href="/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore"> */}
        <Image
          src="/images/banners/roadblock-popup1.webp"
          className="h-[50vh] lg:h-[80vh] w-auto mx-auto"
          width={1024}
          height={1024}
          alt="Infinium"
        />
      {/* </Link> */}
    </>
  )}
</Popup>

    </main>
  );
}
