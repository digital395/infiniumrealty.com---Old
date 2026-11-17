import Footer from "@/components/footer";
import Header from "@/components/header";
import EnquireNow from "@/components/enquire-now";
import QueryForm from "@/components/query-form";
import { Roboto } from "next/font/google";
import Head from "next/head";
import About from "@/components/harmony-apt/about";
import Hero from "@/components/harmony-apt/hero";
import Nav from "@/components/harmony/nav";
import Features from "@/components/harmony-apt/features";
import Amenities from "@/components/harmony/amenities";
import Siteplan from "@/components/harmony-apt/siteplan";
import GallerySection from "@/components/harmony-apt/gallery";
import Price from "@/components/harmony-apt/price";
import Specification from "@/components/harmony-apt/specification";
import Location from "@/components/harmony/location";

const inter = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
});

export default function HarmonyApartmentsPage() {
  return (
    <main className={`min-h-screen ${inter.className} w-full relative`}>
      <Head>
        <title>Harmony Apartments</title>
        <meta
          name="description"
          content="55 thoughtfully planned 3 and 4 BHK apartments across 3.22 acres at Off Avinashi Road, Coimbatore, with 50 lifestyle amenities and convenient city connectivity."
        />
        <meta property="og:title" content="Harmony Apartments" />
        <meta
          property="og:description"
          content="55 thoughtfully planned 3 and 4 BHK apartments across 3.22 acres at Off Avinashi Road, Coimbatore, with 50 lifestyle amenities and convenient city connectivity."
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
