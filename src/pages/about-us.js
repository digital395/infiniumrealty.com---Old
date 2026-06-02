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
import Image from 'next/image';
import Whatsapp from '@/components/whatsapp';

const inter = Roboto({ weight:["100", "300", "400", "500", "700", "900"],subsets: ['latin'] })

export default function About() {
  return (
    <main
      className={`min-h-screen ${inter.className}`}
    >
      <Head>
        <title>About us | Real Estate company in Coimbatore</title>
        <meta
          name="description"
          content="Infinium Developers is the best real estate company, known for building RERA-approved, innovative, sustainable, and vibrant spaces for residential purposes."
        />
        <meta property="og:title" content="About us | Real Estate company in Coimbatore" />
        <meta property="og:description" content="Infinium Developers is the best real estate company, known for building RERA-approved, innovative, sustainable, and vibrant spaces for residential purposes." />
        <meta property="og:image" content="/images/mission.jpg" />
      </Head>
      {/* <TopHeader /> */}
      <Header />
      <section className='flex flex-col gap-2 container mx-auto pt-12 blue-text'>
        <h1 className='text-center text-xl'>About Us</h1>
        <div className='flex gap-2 items-center justify-center text-xs'>
            <Link className='underline' href={"/"}>Home</Link> &gt; <span className='text-gray-400'>About Us</span>
        </div>
      </section>
      
      <section id='home-about' className="flex flex-col gap-12 px-4 py-14 container mx-auto items-center justify-center">
            
            <h3 className="text-4xl text-center text-gray-600 lg:w-2/3 capitalize">
               Introducing INFINIUM. <br />
                <span className="text-2xl"> Enriching Lifestyles</span>
            </h3>
            <p className="text-justify lg:w-2/3 gray-text">
                Welcome to <span className="uppercase blue-text"> Infinium</span>, the epitome of a new-age real estate 
                company that is revolutionizing the industry. We are more than 
                just a property development firm; we are passionate advocates of 
                aspirational and sustainable living. At <span className="uppercase blue-text"> Infinium</span>, we believe 
                in creating vibrant and positive communities that reflect the dreams 
                and aspirations of our clients. Our commitment to sustainability, 
                innovation, and personalized service sets us apart in the real estate 
                landscape.
            </p>
            <h4 className='text-3xl text-center text-gray-600 lg:w-2/3 capitalize'>
              Our Design Philosophy
            </h4>
            
            <p className='text-justify lg:w-2/3 gray-text'>
                <Image src = "/images/about-us/vibrant.jpg" className="my-4 w-full lg:w-auto lg:my-0 lg:float-left lg:mr-4" width={300} height={200} alt='Aspirational Living'  />
                <span className='text-center text-2xl lg:w-2/3 gray-text'>Aspirational Living:</span><br />
                As a forward-thinking company, we embrace the concept of aspirational living. We understand that a home is 
                not merely a structure; it is a sanctuary where dreams are nurtured and passions thrive. With a keen eye for 
                design and an understanding of modern lifestyles, we curate a diverse portfolio of properties that embody 
                the essence of aspiration. From contemporary urban lofts to serene suburban retreats, our offerings cater 
                to the varied desires and preferences of our discerning clientele.</p>
            <p className='text-justify lg:w-2/3 gray-text'>
                <Image src = "/images/about-us/sustainable-living.jpg" className="my-4 w-full lg:w-auto lg:my-0 lg:float-right lg:ml-4" width={300} height={200} alt='Aspirational Living'  />
                <span className='text-center text-2xl lg:w-2/3 gray-text'>Sustainable Living:</span><br />
                What sets <span className="uppercase blue-text"> Infinium</span> apart is our unwavering commitment to sustainable 
                living. We recognize the importance of preserving our planet for future generations, and we integrate eco-friendly 
                practices into every aspect of our operations. From energy-efficient homes to green building certifications, we 
                strive to minimize our environmental impact while maximizing the comfort and well-being of our residents. 
                With <span className="uppercase blue-text"> Infinium</span>, you can embrace a lifestyle that harmoniously blends luxury and sustainability.
            </p>
            <p className='text-justify lg:w-2/3 gray-text'>
                <Image src = "/images/about-us/vibrant-spaces.jpg" className="my-4 w-full lg:w-auto lg:my-0 lg:float-left lg:mr-4" width={300} height={200} alt='Aspirational Living'  />
                <span className='text-center text-2xl lg:w-2/3 gray-text'>Vibrant Spaces:</span><br />
                Vibrancy and positivity are the driving forces behind our approach. We believe that a thriving community is one 
                that fosters a sense of belonging and offers a plethora of enriching experiences. Through meticulous planning 
                and thoughtful design, we create neighbourhoods that inspire and uplift. Our developments boast vibrant social 
                spaces, lush green parks, and state-of-the-art amenities that promote a sense of camaraderie and well-being. 
                With <span className="uppercase blue-text"> Infinium</span>, you become part of a dynamic and inclusive community that radiates positivity.
            </p>
            <p className='text-justify lg:w-2/3 gray-text'>
                <Image src = "/images/about-us/innovation.jpg" className="my-4 w-full lg:w-auto lg:my-0 lg:float-right lg:ml-4" width={300} height={200} alt='Aspirational Living'  />
                <span className='text-center text-2xl lg:w-2/3 gray-text'>Innovation:</span><br />
                As a new age real estate company, we harness the power of technology and innovation to enhance your real estate journey.
                Our user-friendly online platforms provide you with easy access to comprehensive property information, virtual tours, 
                and advanced search tools. We leverage data-driven insights and market intelligence to guide your decision-making 
                process, ensuring that you find the perfect home that aligns with your aspirations and lifestyle.
            </p>
            {/* <p className='text-justify lg:w-2/3 gray-text'>
                At <span className="uppercase blue-text"> Infinium</span>, our mission is to create a seamless and personalized experience for our clients. We prioritize open 
                communication, transparency, and integrity in all our interactions. Our dedicated team of professionals is here to 
                listen, understand your unique needs, and provide expert guidance at every step of the way. We believe that your real 
                estate journey should be stress-free and enjoyable, and we are committed to making that a reality.
            </p> */}
            <p className='text-justify lg:w-2/3 gray-text'>
                Join us at <span className="uppercase blue-text"> Infinium</span> as we redefine real estate by combining aspirational living, sustainable practices, and a vibrant, 
                positive community. Experience the future of real estate today and embark on a journey that not only fulfils your dreams 
                but also leaves a lasting positive impact. Give us an opportunity to guide you to a new era of extraordinary living.
            </p>
        </section>
        <Seperator />
        <MisiionVision showBoth={1} />
      <Seperator />
      {/* <Services /> */}
      {/* <QueryForm /> */}
      <Footer />
      <Whatsapp/>
    </main>
  )
}
