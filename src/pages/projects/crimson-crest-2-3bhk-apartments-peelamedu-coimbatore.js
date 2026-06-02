import ConfigurationTable from '@/components/configuration-table'
import CrimsonAbout from '@/components/crimson-about'
import CrimsonAmenitiesSlider from '@/components/crimson-amenities-slider'
import CrimsonFeatures from '@/components/crimson-features'
import CrimsonLocation from '@/components/crimson-location'
import CrimsonNav from '@/components/crimson-nav'
import CrimsonProjectGallery from '@/components/crimson-project-gallery'
import CrimsonProjectSection from '@/components/crimson-project-section'
import CrimsonSiteplanSlider from '@/components/crimson-siteplan-slider'
import CrimsonSpecification from '@/components/crimson-specification'
import EnquireNow from '@/components/enquire-now'
import Footer from '@/components/footer'
import Header from '@/components/header'
import QueryForm from '@/components/query-form'
import TopHeader from '@/components/top-header'
import { Roboto } from 'next/font/google'
import Head from 'next/head'
import Script from 'next/script'
import { useCallback } from 'react'


const inter = Roboto({ weight:["100", "300", "400", "500", "700", "900"],subsets: ['latin'] })

export default function(){



    return(
        <main className={`min-h-screen ${inter.className} w-full relative`}>
            <Head>
                <title>Infinium Crimson Crest: Luxury 2 &amp; 3 BHK Apartments, Coimbatore</title>
                <meta
                name="description"
                content="Experience luxury at Infinium Crimson Crest with spacious 2 & 3 BHK apartments and 40+ premium amenities. Just 2 minutes from Tidel Park, Peelamedu, Coimbatore. Book your dream home today!"
                />
                <meta property="og:title" content="Infinium Crimson Crest: Luxury 2 &amp; 3 BHK Apartments, Coimbatore" />
                <meta property="og:description" content="Experience luxury at Infinium Crimson Crest with spacious 2 & 3 BHK apartments and 40+ premium amenities. Just 2 minutes from Tidel Park, Peelamedu, Coimbatore. Book your dream home today!" />
                <meta property="og:image" content="/images/projects/central-16/infinium-central-16.png" />
                <script src='/js/common.js' />
            </Head>
            {/* <TopHeader /> */}
            <Header isSticky={0} />
            <CrimsonProjectSection />
            <CrimsonAbout />
            <CrimsonNav />
            <CrimsonFeatures />
            <CrimsonAmenitiesSlider />
            <CrimsonSiteplanSlider />
            <CrimsonProjectGallery />
            <ConfigurationTable/>
            <CrimsonSpecification />
            {/* <ProjectPricing /> */}
            <CrimsonLocation/>
            <QueryForm />
            <Footer />
            <EnquireNow />
        </main>
    )
}   