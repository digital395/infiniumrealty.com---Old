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
import TopHeader from '@/components/top-header'
import { Roboto } from 'next/font/google'
import Head from 'next/head'
import SkySpecification from '@/components/infinium-sky-9/sky-specification'


const inter = Roboto({ weight:["100", "300", "400", "500", "700", "900"],subsets: ['latin'] })

export default function(){
    return(
        <main className={`min-h-screen ${inter.className} w-full relative`}>
            <Head>
                <title>Infinium Sky 9 - Premium 2 & 3 BHK apartments in Coimbatore</title>
                <meta
                name="description"
                content="Infinium Sky 9 offers luxury 2 & 3 BHK apartments in Coimbatore with 35+ amenities, just 2 mins from Avinashi Road. Embrace upscale living and book your dream home now!"
                />
                <meta property="og:title" content="Infinium Sky 9 - Premium 2 & 3 BHK apartments in Coimbatore" />
                <meta property="og:description" content="Infinium Sky 9 offers luxury 2 & 3 BHK apartments in Coimbatore with 35+ amenities, just 2 mins from Avinashi Road. Embrace upscale living and book your dream home now!" />
                <meta property="og:image" content="/images/projects/sky-9/sky-9-logo.png" />
                <script src='/js/common.js' />
            </Head>
            {/* <TopHeader /> */}
            <Header isSticky={0} />
            <SkyProjectSection />
            <SkyAbout />
            <SkyNav />
            <SkyFeatures />
            <SkyAmenities />
            <SkySiteplan />
            <SkyGallery />
            <SkyPricing />
            <SkySpecification />
            <SkyLocation/>
            <QueryForm />
            <Footer />
            <EnquireNow />
        </main>
    )
}   