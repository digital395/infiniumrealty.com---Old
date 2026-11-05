import Footer from '@/components/footer';
import Header from '@/components/header';
import EnquireNow from '@/components/enquire-now';
import QueryForm from '@/components/query-form';
import { Roboto } from 'next/font/google';
import Head from 'next/head';
import About from '@/components/harmony/about';
import Hero from '@/components/harmony/hero';
import Nav from '@/components/harmony/nav';
import Features from '@/components/harmony/features';
import Amenities from '@/components/harmony/amenities';
import Siteplan from '@/components/harmony/siteplan';
import GallerySection from '@/components/harmony/gallery';
import Price from '@/components/harmony/price';
import Specification from '@/components/harmony/specification';
import Location from '@/components/harmony/location';


const inter = Roboto({ weight:["100", "300", "400", "500", "700", "900"],subsets: ['latin'] })

export default function(){
    return(
        <main className={`min-h-screen ${inter.className} w-full relative`}>
            <Head>
                <title>Infinium Harmony</title>
                <meta
                name="description"
                content="Apartments and villas in one thoughtfully 
planned community. 90 residences across 
3.22 acres, minutes from the airport and 
the Kalapatti IT corridor"
                />
                <meta property="og:title" content="Infinium Harmony" />
                <meta property="og:description" content="Apartments and villas in one thoughtfully 
planned community. 90 residences across 
3.22 acres, minutes from the airport and 
the Kalapatti IT corridor" />
                <meta property="og:image" content="/images/projects/harmony/logo.png" />
                <script src='/js/common.js' />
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
    )
}