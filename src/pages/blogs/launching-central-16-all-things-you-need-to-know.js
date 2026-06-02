import { Roboto } from 'next/font/google'
import Head from 'next/head'
import TopHeader from '@/components/top-header'
import Header from '@/components/header'
import Projects from '@/components/projects'
import BrandSection from '@/components/brand-section'
import QueryForm from '@/components/query-form'
import Footer from '@/components/footer';
import Link from 'next/link';
import Image from 'next/image'
import Whatsapp from '@/components/whatsapp'

const inter = Roboto({ weight:["100", "300", "400", "500", "700", "900"],subsets: ['latin'] })

export default function OurProjects() {
  return (
    <main
      className={`min-h-screen ${inter.className}`}
    >
      <Head>
        <title>Concept to Reality | All things about Central 16 | Luxurious Villa in Coimbatore</title>
        <meta
          name="description"
          content="Explore the journey from concept to reality with our in-depth blog on Central 16, the luxurious villa development in Coimbatore."
        />
        <meta property="og:title" content="Concept to Reality | All things about Central 16 | Luxurious Villa in Coimbatore" />
        <meta property="og:description" content="Explore the journey from concept to reality with our in-depth blog on Central 16, the luxurious villa development in Coimbatore." />
        <meta property="og:image" content="/images/blogs/reality.jpg" />
      </Head>
      {/* <TopHeader /> */}
      <Header />
      <section className='flex flex-col gap-2 container mx-auto pt-12 blue-text'>
        
        <div className='flex gap-4 items-center justify-center px-4'>
            <Link className='underline' href={"/"}>Home</Link> &gt; <Link className='underline' href={"/blogs"}>Blogs</Link>&gt; <span className='text-gray-400'>From Concept to Reality: All things you need to know about our Soon-to-Be-Launched Project</span>
        </div>
      </section>
      <section className='container mx-auto px-4 py-14'>
        <div className='flex flex-col gap-12 justify-start items-center'>
            <div className='grid gap-12'>
                
                <div className='relative flex flex-col gap-4 items-start justify-center lg:w-2/3 mx-auto'>
                    <h1 className='text-left text-3xl'>From Concept to Reality: All things you need to know about our Soon-to-Be-Launched Project</h1>
                    <div className='text-gray-500 flex items-center justify-start gap-4'>
                        <span><Image src='/images/icons/calendar.png' width={15} className='' height={15}/></span>
                        <span>13<sup>th</sup> Aug 2024</span>
                        <span><Image src='/images/icons/user.png' width={12} height={12}/> </span>
                        <span>By - Infinium</span>
                    </div>
                    <div className='relative min-h-[450px] w-full lg:w-2/3 mx-auto'>
                        <Image src={"/images/blogs/reality.jpg"} fill className='object-cover' />
                    </div>
                    <p className='text-gray-500'>
                        <span className='text-8xl text-black'>A</span>t Infinium Developers, we are delighted to unveil our latest project: Infinium Central 16, a collection of luxurious Mediterranean-style villas situated in the heart of Coimbatore. This exclusive project offers a unique blend of historical charm and modern sophistication, specially crafted for people looking for distinctive grace and an opulent lifestyle.
                    </p>
                    <p className='text-gray-500 font-bold'>
                    1. A Rich Historical Tapestry:
                    </p>
                    <p className='text-gray-500'>
                    Infinium Central 16 is set in the prestigious Central Studios, a location steeped in history. Once a bustling hub for South Indian cinema, Central Studios was a vibrant center of creativity and entertainment during 1935 to 1960. It served as the launch pad for four Chief Ministers of Tamilnadu, namely C.N. Annadurai, M. Karunanidhi, M.G. Ramachandran and V.N. Janaki.  Its legacy as a cultural landmark enriches the ambiance of this new residential development, which seamlessly blends the area’s storied past with contemporary luxury villas in Ramanathapuram, Coimbatore.<br/><br/>
                    The transformation of Central Studios into a premium residential community honors its historical significance while providing a modern living experience. Infinium Central 16 combines the essence of this iconic location with state-of-the-art facilities, to offer a living atmosphere that is inherently modern and historical at once.
                    </p>
                    <p className='text-gray-500 font-bold'>
                    2. Architectural Excellence and Design:
                    </p>
                    <p className='text-gray-500'>
                    Our Mediterranean-style villas at Infinium Central 16 are meticulously designed to embody timeless elegance and modern functionality. Each of the 16 exclusive 4-BHK villas boasts a spacious layout that enhances natural light and airflow. Here’s a closer look at what makes these homes truly exceptional:<br/>
                    -   Expansive Living Areas: The villas feature open-plan designs with high ceilings and premium marble flooring that create a sense of grandeur and spaciousness. Large windows invite abundant natural light, making the interiors bright and airy. These areas are perfect for both relaxing and hosting gatherings.<br/>
                    -   Luxurious Master Bedrooms: Each villa includes lavish master bedrooms with wooden flooring that serve as private retreats. Many bedrooms feature balconies or terraces, providing serene outdoor spaces where you can unwind and enjoy the surrounding views.<br/>
                    -   Private Gardens: Each villa is complemented by its own landscaped garden with a seating deck, offering a serene outdoor area ideal for relaxation, outdoor dining, or social events. These gardens enhance the living experience, providing a personal sanctuary within your home.<br/>
                    </p>
                    <p className='text-gray-500 font-bold'>
                    3. Premium Amenities for an Elevated Lifestyle:
                    </p>
                    <p className='text-gray-500'>
                    Infinium Central 16 is designed to provide an unparalleled living experience, with a range of high-end amenities tailored to enhance your lifestyle:<br/>
                    -   Clubhouse and Gym: Our state-of-the-art clubhouse and fully equipped gym offer opportunities for relaxation and fitness, enhancing the community experience.<br/>
                    -   Games Room: The games room provides a space for leisure and entertainment, perfect for family fun and socializing.<br/>
                    - Party Hall: The party hall offers a stylish and versatile space, ideal for hosting unforgettable celebrations and social gatherings.<br/>
                    -   Home Theatre: For movie enthusiasts, our villas feature dedicated provision for home theatre rooms where you can enjoy cinematic experiences without leaving your home.
                    </p>
                    <p className='text-gray-500 font-bold'>
                    4. Ideal Location and Connectivity:
                    </p>
                    <p className='text-gray-500'>
                    Strategically located just 2 minutes off Trichy Road, Infinium Central 16 offers exceptional connectivity to key areas in Coimbatore. The location provides easy access to:<br/>
                    -   Educational Institutions: Proximity to top schools & colleges ensures that families have convenient access to quality education for their children.<br/>
                    -   Healthcare Facilities: Residents will benefit from proximity to reputable hospitals and healthcare centers, ensuring quick access to medical services.<br/>
                    -   Coimbatore Smart City Lakes: The nearby lakes offer recreational opportunities and enhance the natural beauty of the area.<br/>
                    -   Major Highways and Transport Links: Convenient access to major highways facilitates smooth commutes, while the proximity to the railway station and international airport makes travel easy.
                    </p>
                    <p className='text-gray-500 font-bold'>
                    5. A Unique Opportunity for Premium Investors:
                    </p>
                    <p className='text-gray-500'>
                    With only 16 villas available, Infinium Central 16 represents a rare opportunity to own a piece of Coimbatore’s prestigious heritage while enjoying modern luxury. The limited availability ensures that each resident will be part of an exclusive community, enhancing the allure of this exceptional development.
                    </p>
                    <p className='text-gray-500 font-bold'>
                    6. Connect with Us:
                    </p>
                    <p className='text-gray-500'>
                    We invite you to discover the luxurious lifestyle that awaits you at Infinium Central 16. For more information or to schedule a visit, please contact us @ +91 97870 10000. Experience firsthand the unique blend of historical charm and modern sophistication that defines our Mediterranean-style villas. <br/><br/>
                    Invest in a home where luxury meets legacy, and enjoy the exceptional living experience crafted by us. Your dream home at Infinium Central 16 is just a call away!
                    </p>
                    
                    <p>Tags:</p>
                    <div className='tags flex flex-wrap gap-3'>
                        <span className='px-4 py-2 border border-gray-800 rounded-2xl'>A Rich Historical Tapestry</span>
                        <span className='px-4 py-2 border border-gray-800 rounded-2xl'>Architectural Excellence</span>
                        <span className='px-4 py-2 border border-gray-800 rounded-2xl'>Design</span>
                        <span className='px-4 py-2 border border-gray-800 rounded-2xl'>Elevated Lifestyle</span>
                        <span className='px-4 py-2 border border-gray-800 rounded-2xl'>Connectivity</span>
                        <span className='px-4 py-2 border border-gray-800 rounded-2xl'>Premium Investor</span>
                        <span className='px-4 py-2 border border-gray-800 rounded-2xl'>Unique Opportunity</span>
                    </div>
                </div>
            </div>
        </div>
      </section>
      <Projects />
      <Footer />
      <Whatsapp/>
    </main>
  )
}
