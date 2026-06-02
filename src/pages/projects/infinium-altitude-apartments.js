import ConfigurationTable from "@/components/altitude-pricing";
import AltitudeAbout from "@/components/altitude-about";
import AltitudeAmenitiesSlider from "@/components/altitude-amenities-slider";
import AltitudeFeatures from "@/components/altitude-features";
import AltitudeLocation from "@/components/altitude-location.js";
import CrimsonNav from "@/components/crimson-nav";
import GltitudeGallery from "@/components/altitude-gallery";
import AltitudeProjectSection from "@/components/altitude-project-section";
import AltitudeSiteplan from "@/components/altitude-siteplan";
import AltitudeSpecification from "@/components/altitude-specification";
import EnquireNow from "@/components/enquire-now";
import Footer from "@/components/footer";
import Header from "@/components/header";
import QueryForm from "@/components/query-form";
import TopHeader from "@/components/top-header";
import { Roboto } from "next/font/google";
import Head from "next/head";
import Script from "next/script";
import { useCallback } from "react";

const inter = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
});

export default function () {
  return (
    <main className={`min-h-screen ${inter.className} w-full relative`}>
      <Head>
        <title>
          Infinium Altitude : Luxury 2 &amp; 3 BHK Apartments, Coimbatore
        </title>
        <meta
          name="description"
          content="Experience luxury at Infinium Altitude with spacious 2 & 3 BHK apartments and 40+ premium amenities. Just 2 minutes from Tidel Park, Peelamedu, Coimbatore. Book your dream home today!"
        />
        <meta
          property="og:title"
          content="Infinium Altitude: Luxury 2 &amp; 3 BHK Apartments, Coimbatore"
        />
        <meta
          property="og:description"
          content="Experience luxury at Infinium Altitude with spacious 2 & 3 BHK apartments and 40+ premium amenities. Just 2 minutes from Tidel Park, Peelamedu, Coimbatore. Book your dream home today!"
        />
        <meta
          property="og:image"
          content="/images/projects/central-16/infinium-central-16.png"
        />
        <script src="/js/common.js" />
      </Head>
      {/* <TopHeader /> */}
      <Header isSticky={0} />
      <AltitudeProjectSection />
      <AltitudeAbout />
      {/**  <CrimsonNav />*/}
      <AltitudeFeatures />
      <AltitudeAmenitiesSlider />
      <AltitudeSiteplan />
      <GltitudeGallery />
      <ConfigurationTable />
      {/*  <AltitudeSpecification />
            <ProjectPricing /> */}
      <AltitudeLocation />
      <QueryForm />
      <Footer />
      <EnquireNow />
    </main>
  );
}
