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

const inter = Roboto({ weight:["100", "300", "400", "500", "700", "900"], subsets: ['latin'] })

export default function About() {
  return (
    <main
      className={`min-h-screen ${inter.className}`}
    >
      <Head>
        <title>Careers | Employment Opportunity with Infinium | Property Developers in Coimbatore </title>
        <meta
          name="description"
          content="Explore the latest career opportunities with Infinium. Join us and become part of  Coimbatore’s best real estate firm. Apply now for an exceptional career growth"
        />
        <meta property="og:title" content="Careers | Employment Opportunity with Infinium | Property Developers in Coimbatore " />
        <meta property="og:description" content="Explore the latest career opportunities with Infinium. Join us and become part of  Coimbatore’s best real estate firm. Apply now for an exceptional career growth" />
        <meta property="og:image" content="/images/mission.jpg" />
      </Head>
      {/* <TopHeader /> */}
      <Header />
      <section className='flex flex-col gap-2 container mx-auto pt-12 blue-text'>
        <h1 className='text-center text-xl'>Career</h1>
        <div className='flex gap-4 items-center justify-center text-xs'>
            <Link className='underline' href={"/"}>Home</Link> &gt; <span className='text-gray-400'>Career</span>
        </div>
      </section>
      
      <section className="grid lg:grid-cols-3 gap-12 px-4 py-14 container mx-auto items-center justify-center">
        <h3 className="text-4xl lg:col-span-3 text-center text-gray-600 w-full">Become a part of <span className="uppercase blue-text"> Infinium's </span> Ethos</h3>
        <p className='lg:col-span-3 text-justify font-light text-gray-600 lg:w-1/3 mx-auto mb-10'>The <span className="blue-text">purpose</span> of our business is to create wealth,
          <span className="blue-text"> not</span> only for our promoters but to create 
          <span className="blue-text"> a sense of ownership</span> for every individual in the team and
          <span className="blue-text"> share the wealth</span></p>
                      
        <div className='flex flex-col gap-4 items-center col-span-1 justify-center p-4 rounded shadow blue-bg'>
            <span className='text-2xl text-center'>Sr Executive</span>
            <span className='text-md'>Telemarketing</span>
            <span className='text-md'>Coimbatore, India</span>
        </div>


        <div className='flex flex-col gap-4 items-center col-span-1 justify-center p-4 rounded shadow'>
            <span className='text-2xl text-center blue-text'>Manager</span>
            <span className='text-md'>Purchase</span>
            <span className='text-md'>Coimbatore, India</span>
            
        </div>


        <div className='flex flex-col gap-4 items-center col-span-1 justify-center p-4 rounded shadow blue-bg'>
            <span className='text-2xl text-center'>Assistant Manager</span>
            <span className='text-md'>Stores</span>
            <span className='text-md'>Coimbatore, India</span>
            
        </div>


        <div className='flex flex-col gap-4 items-center col-span-1 justify-center p-4 rounded shadow'>
            <span className='text-2xl text-center blue-text'>Sr Engineer</span>
            <span className='text-md'>Engineering</span>
            <span className='text-md'>Coimbatore, India</span>
            
        </div>

        <div className='flex flex-col gap-4 items-center col-span-1 justify-center p-4 rounded shadow blue-bg'>
            <span className='text-2xl text-center'>Assistant Manager</span>
            <span className='text-md'>QS</span>
            <span className='text-md'>Coimbatore, India</span>
            
        </div>
        <div className='flex flex-col gap-4 items-center col-span-1 justify-center p-4 rounded shadow'>
            <span className='text-2xl text-center blue-text'>Assistant Manager</span>
            <span className='text-md'>Design</span>
            <span className='text-md'>Coimbatore, India</span>
            
        </div>
        <div className='lg:col-span-3 text-center flex flex-col gap-8 items-center justify-center mt-12'>
            <span className='text-md'> Contact details </span>
            <div className='w-full flex lg:flex-row flex-col gap-12 items-center justify-center'>
              <span className='text-md'> Phone : <Link className='underline' href="tel:+9104223524400">+91 0422 3524400</Link></span>
              <span className='text-md'>Email: <Link className='underline' href="mailto:official@infiniumrealty.com">official@infiniumrealty.com</Link></span>
            </div>
            <Link className='primary-btn px-2 py-1 rounded-md' href="mailto:official@infiniumrealty.com">Apply Now</Link>
        </div>
      </section>
      <Footer />
      <Whatsapp/>
    </main>
  )
}