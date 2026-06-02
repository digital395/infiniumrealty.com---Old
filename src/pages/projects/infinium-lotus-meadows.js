import Footer from '@/components/footer'
import Header from '@/components/header'
import SkyAbout from '@/components/infinium-sky-9/sky-about'
import SkyAmenities from '@/components/infinium-sky-9/sky-amenities'
import SkyFeatures from '@/components/infinium-sky-9/sky-features'
import SkyGallery from '@/components/infinium-sky-9/sky-gallery'
import SkyLocation from '@/components/infinium-sky-9/sky-location'
import SkyNav from '@/components/infinium-sky-9/sky-nav'
import SkyPricing from '@/components/infinium-sky-9/sky-pricing'
import SkyProjectSection from '@/components/infinium-sky-9/sky-project-section'
import SkySiteplan from '@/components/infinium-sky-9/sky-siteplan'
import EnquireNow from '@/components/enquire-now'
import QueryForm from '@/components/query-form'
import { Roboto } from 'next/font/google'
import Head from 'next/head'
import SkySpecification from '@/components/infinium-sky-9/sky-specification'
import LotusMeadowsProjectSection from '@/components/lotus-meadows/lotus-meadows-project-section'
import LotusMeadowsAbout from '@/components/lotus-meadows/lotus-meadows-about'
import LotusMeadowsNav from '@/components/lotus-meadows/lotus-meadows-nav'
import LotusMeadowsAmenities from '@/components/lotus-meadows/lotus-meadows-amenities'
import LotusMeadowsSiteplan from '@/components/lotus-meadows/lotus-meadows-siteplan'
import LotusMeadowsGallery from '@/components/lotus-meadows/lotus-meadows-gallery'
import LotusMeadowsPricing from '@/components/lotus-meadows/lotus-meadows-pricing'
import LotusMeadowsSpecification from '@/components/lotus-meadows/lotus-meadows-specification'
import LotusMeadowsLocation from '@/components/lotus-meadows/lotus-meadows-location'
import LotusMeadowsFeatures from '@/components/lotus-meadows/lotus-meadows-features'


const inter = Roboto({ weight:["100", "300", "400", "500", "700", "900"],subsets: ['latin'] })

export default function(){
    return(
        <main className={`min-h-screen ${inter.className} w-full relative`}>
            <Head>
                <title>Infinium Lotus Meadows</title>
                <meta
                name="description"
                content="Infinium Lotus Meadows is a luxurious residential project offering modern amenities and serene living spaces."
                />
                <meta property="og:title" content="Infinium Lotus Meadows" />
                <meta property="og:description" content="Infinium Lotus Meadows is a luxurious residential project offering modern amenities and serene living spaces." />
                <meta property="og:image" content="/images/projects/lotus-meadows/logo.png" />
                <script src='/js/common.js' />
            </Head>
            <Header isSticky={0} />
            <LotusMeadowsProjectSection />
            <LotusMeadowsAbout />
            <LotusMeadowsNav />
            <LotusMeadowsFeatures />
            <LotusMeadowsAmenities />
            <LotusMeadowsSiteplan />
            <LotusMeadowsGallery />
            <LotusMeadowsPricing />
            <LotusMeadowsSpecification />
            <LotusMeadowsLocation />
            <QueryForm />
            <Footer />
            <EnquireNow />
        </main>
    )
}