import { Roboto } from 'next/font/google'
import Head from 'next/head'
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import TopHeader from '@/components/top-header'
import Header from '@/components/header'
import Banner from '@/components/banner'
import HomeAbout from '@/components/home-about'
import Seperator from '@/components/seperator'
import MisiionVision from '@/components/misiion-vision'
import Projects from '@/components/projects'
import BrandSection from '@/components/brand-section'
import Services from '@/components/services'
import NewsMedia from '@/components/news-media'
import Blogs from '@/components/blogs'
import QueryForm from '@/components/query-form'
import Footer from '@/components/footer';
import Link from 'next/link';
import Whatsapp from '@/components/whatsapp';

const inter = Roboto({ weight:["100", "300", "400", "500", "700", "900"],subsets: ['latin'] })

export default function OurProjects() {
  return (
    <main
      className={`min-h-screen ${inter.className}`}
    >
      <Head>
        <title>4 BHK Luxurious Villas for Sale in Coimbatore | Infinium Central 16</title>
        <meta
          name="description"
          content="Infinium Central 16 is Coimbatore’s Uber Luxurious 4 BHK villa. The Villa community offers RERA approved villas with world class amenities."
        />
        <meta property="og:title" content="4 BHK Luxurious Villas for Sale in Coimbatore | Infinium Central 16" />
        <meta property="og:description" content="Infinium Central 16 is Coimbatore’s Uber Luxurious 4 BHK villa. The Villa community offers RERA approved villas with world class amenities." />
        <meta property="og:image" content="/images/mission.jpg" />
      </Head>
      {/* <TopHeader /> */}
      <Header />
      <section className='flex flex-col gap-2 container mx-auto pt-12 blue-text'>
        <h1 className='text-center text-xl'>Projects</h1>
        <div className='flex gap-4 items-center justify-center text-xs'>
            <Link className='underline' href={"/"}>Home</Link> &gt; <span className='text-gray-400'>Projects</span>
        </div>
      </section>
      
      <Projects shoTopImage={0} />
      <BrandSection />
      <QueryForm />
      <Footer />
      <Whatsapp/>
    </main>
  )
}
