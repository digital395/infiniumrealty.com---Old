import Footer from "@/components/footer";
import Header from "@/components/header";
import EnquireNow from "@/components/enquire-now";
import QueryForm from "@/components/query-form";
import { Roboto } from "next/font/google";
import Head from "next/head";
import About from "@/components/harmony-villa/about";
import Hero from "@/components/harmony-villa/hero";
import Nav from "@/components/harmony/nav";
import Features from "@/components/harmony-villa/features";
import Amenities from "@/components/harmony/amenities";
import Siteplan from "@/components/harmony-villa/siteplan";
import GallerySection from "@/components/harmony-villa/gallery";
import Price from "@/components/harmony-villa/price";
import Specification from "@/components/harmony-villa/specification";
import Location from "@/components/harmony/location";

const inter = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
});

export default function HarmonyVillaPage() {
  return (
    <main className={`min-h-screen ${inter.className} w-full relative`}>
      <Head>
        <title>Harmony Villa</title>
        <meta
          name="description"
          content="35 premium villas at Off Avinashi Road, Coimbatore, with thoughtfully planned 3 and 4 BHK homes, community amenities and convenient city connectivity."
        />
        <meta property="og:title" content="Harmony Villa" />
        <meta
          property="og:description"
          content="35 premium villas at Off Avinashi Road, Coimbatore, with thoughtfully planned 3 and 4 BHK homes, community amenities and convenient city connectivity."
        />
        <meta property="og:image" content="/images/projects/harmony/logo.png" />
        <script src="/js/common.js" />
      </Head>
      <Header isSticky={0} />
      <Hero />
      <About />
      <Nav />
      <Features />
      <Amenities />
      <Siteplan />
      <GallerySection />
      <Price />
      <Specification />
      <Location />
      <QueryForm />
      <Footer />
      <EnquireNow />
    </main>
  );
}
