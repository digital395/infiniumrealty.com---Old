import { Roboto } from "next/font/google";
import Head from "next/head";
import TopHeader from "@/components/top-header";
import Header from "@/components/header";
import Projects from "@/components/projects";
import BrandSection from "@/components/brand-section";
import QueryForm from "@/components/query-form";
import Footer from "@/components/footer";
import Link from "next/link";
import Image from "next/image";
import Whatsapp from "@/components/whatsapp";

const inter = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
});

export default function OurProjects() {
  return (
    <main className={`min-h-screen ${inter.className}`}>
      <Head>
        <title>
        Infinium Crimson Crest: A New Benchmark for Luxury Living in
        Coimbatore
        </title>
        <meta
          name="description"
          content="Infinium Crimson Crest offers luxury 2 & 3 BHK apartments in Coimbatore, featuring 40+ amenities, modern design, and a prime location near TIDEL Park."
        />
        <meta
          property="og:title"
          content="Infinium Crimson Crest: A New Benchmark for Luxury Living in
          Coimbatore"
        />
        <meta
          property="og:description"
          content="Infinium Crimson Crest offers luxury 2 & 3 BHK apartments in Coimbatore, featuring 40+ amenities, modern design, and a prime location near TIDEL Park."
        />
        <meta property="og:image" content="/images/blogs/reality.jpg" />
      </Head>
      {/* <TopHeader /> */}
      <Header />
      <section className="flex flex-col gap-2 container mx-auto pt-12 blue-text">
        <div className="flex gap-4 items-center justify-center px-4">
          <Link className="underline" href={"/"}>
            Home
          </Link>{" "}
          &gt;{" "}
          <Link className="underline" href={"/blogs"}>
            Blogs
          </Link>
          &gt;{" "}
          <span className="text-gray-400">
            Launching Infinium Crimson Crest: A New Benchmark for Astounding
            Living in Coimbatore
          </span>
        </div>
      </section>
      <section className="container mx-auto px-4 py-14">
        <div className="flex flex-col gap-12 justify-start items-center">
          <div className="grid gap-12">
            <div className="relative flex flex-col gap-4 items-start justify-center lg:w-2/3 mx-auto">
              <h1 className="text-left text-3xl">
                Launching Infinium Crimson Crest: A New Benchmark for Astounding
                Living in Coimbatore
              </h1>
              <div className="text-gray-500 flex items-center justify-start gap-4">
                <span>
                  <Image
                    src="/images/icons/calendar.png"
                    width={15}
                    className=""
                    height={15}
                  />
                </span>
                <span>
                    17<sup>th</sup> Oct 2024
                </span>
                <span>
                  <Image src="/images/icons/user.png" width={12} height={12} />{" "}
                </span>
                <span>By - Infinium</span>
              </div>
              <div className="relative min-h-[450px] w-full lg:w-2/3 mx-auto">
                <Image
                  src={"/images/blogs/Blog1.jpg"}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-gray-500">
                <span className="text-8xl text-black">A</span>t Infinium
                Developers, we are thrilled to announce the launch of Infinium
                Crimson Crest, premier 2 and 3 BHK apartments in Coimbatore that
                set a new standard for premium living. With over 15 years of
                experience crafting exceptional residential and commercial
                spaces, <a className="text-blue-600 underline" href={"https://infiniumrealty.com"}>Infinium Developers</a> has created communities emphasizing
                high-quality amenities, thoughtful design, and convenient
                living.
              </p>
              <p className="text-gray-500 font-bold">
                1. A Hub of World-class Amenities
              </p>
              <p className="text-gray-500">
                At the heart of Infinium Crimson Crest lies the expansive 15,000
                sq. ft. clubhouse, one of the largest in the locality, offering
                a variety of lifestyle amenities designed to enhance residents'
                daily lives. The community has over 40 amenities and is a place
                for relaxation, recreation, and socialization. <br /><br />
                Outdoor Amenities include a stunning swimming pool and a
                separate kids' pool, perfect for families looking to enjoy sunny
                days together. For sports enthusiasts, the project features a
                badminton court and a versatile turf area that accommodates both
                football and cricket, ensuring that residents have opportunities
                to stay active. The outdoor gym and yoga deck offer spaces for
                fitness and wellness amidst lush surroundings. <br /><br />
                Children will love the dedicated play area, designed to provide
                a safe and stimulating environment to explore and play. Unique
                features like a trampoline and a rock climbing wall make the
                outdoor experience even more exciting. For social gatherings,
                the dining deck and rooftop barbeque lawn offer picturesque
                spots for entertaining family and friends against a backdrop of
                greenery.
                <br /><br />
                Indoor Amenities further enhance the living experience. The mini
                theatre provides a private cinematic experience, ideal for movie
                nights with loved ones. The games room and business center cater
                to both leisure and productivity, making it easy to balance work
                and play. Additionally, the party hall is a versatile space
                perfect for hosting events and celebrations.
              </p>
              <p className="text-gray-500 font-bold">
                2. Thoughtfully Designed Living Spaces
              </p>
              <p className="text-gray-500">
                Infinium Crimson Crest offers 130 spacious  <a className="text-blue-600 underline" href={"https://infiniumrealty.com/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore"}>apartments in Coimbatore</a> that prioritize comfort and elegance. The 2 BHK
                apartments range from 1171 sq. ft. to 1223 sq.ft., while the 3
                BHK apartments span from 1515 sq. ft. to 1520 sq. ft. Each home
                is meticulously designed to maximize natural light and
                ventilation, ensuring a welcoming atmosphere that enhances the
                living experience. The apartments are thoughtfully designed with
                Vaastu principles in mind, ensuring a harmonious living
                environment. The kitchens are strategically placed in the NW or
                SE corners, enhancing the overall functionality of the spaces.
                <br /><br />
                The interiors feature superior vitrified tile finishes in living
                spaces, kitchens, and bedrooms, elevating the aesthetic appeal.
                Residents will appreciate the premium CP and sanitary fittings
                sourced from leading brands like American Standard and Grohe,
                guaranteeing durability and style. The UPVC windows and French
                doors with toughened glass not only enhance safety but also
                provide stunning views of the surroundings. <br /><br />
                Every apartment is equipped with power backup, ensuring comfort
                and peace of mind during power outages. The thoughtful design
                extends beyond aesthetics to functionality, making each space as
                practical as it is beautiful.
              </p>
              <p className="text-gray-500 font-bold">
                3. Emphasizing Community and Sustainability
              </p>
              <p className="text-gray-500">
                A unique aspect of <a className="text-blue-600 underline" href={"https://infiniumrealty.com/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore"}>Infinium Crimson Crest</a> is its commitment to
                sustainability and community living. With 50% open space
                allocated for greenery and recreational areas, residents can
                enjoy ample outdoor spaces for relaxation and social
                interaction. The vehicle-free podium enhances safety and creates
                a serene environment, allowing families to stroll and socialize
                freely.<br /><br />
                 Sustainable practices are integrated into the project,
                including rainwater harvesting systems to conserve water and a
                centralized water treatment plant to ensure clean, safe water
                for all residents. The sewage treatment plant further
                underscores our commitment to eco-friendly living, promoting
                responsible waste management.
              </p>
              <p className="text-gray-500 font-bold">
                4. Prime Location with Convenient Access
              </p>
              <p className="text-gray-500">
                Crimson Crest is strategically located just 2 minutes from TIDEL
                Park and within a short drive of key amenities, ensuring that
                everything residents need is conveniently accessible. Major
                attractions like KMCH, Broadway Cinemas, and Coimbatore
                International Airport are all within a 5 to 10-minute drive,
                making travel and entertainment hassle-free.
                <br /><br />
                The project is also close to esteemed educational institutions
                such as PSG College of Technology and GRG Schools, providing
                families with access to quality education. Shopping malls and
                dining options in the vicinity further enhance the appeal of
                this prime location, making it an ideal choice for families and
                professionals alike.
              </p>
              <p className="text-gray-500 font-bold">5. Conclusion</p>
              <p className="text-gray-500">
                Infinium Crimson Crest is more than just a residential project;
                it represents a lifestyle where elegance meets comfort,
                community, and sustainability. With its extensive range of
                amenities, spacious living areas, and prime location, Crimson
                Crest is designed for those who seek the best in life.
                <br /><br />
                We invite you to explore this exceptional community and discover
                a home that truly reflects your aspirations. With every detail
                meticulously crafted, Infinium Crimson Crest offers an
                unparalleled living experience. For those interested in making
                Crimson Crest their home, you can visit our website {" "} 
                 <a className="text-blue-600 underline" href={"http://www.infiniumrealty.com"}>www.infiniumrealty.com</a>, or reach us at +91 97870 10000 or
                e-mail at <a className="text-blue-600 underline" href={"Sales@infiniumrealty.com"}>sales@infiniumrealty.com</a>. Welcome to your new home at
                Infinium Crimson Crest, where every day is an invitation to live
                life to the fullest!
                <br /><br />
                Explore our blog for expert real estate insights! Discover why
                Coimbatore is the best place to invest through our <a className="text-blue-600 underline" href={"https://infiniumrealty.com/blogs/reasons-to-invest-in-coimbatore-prime-location"}>'Why
                Coimbatore is the Best Place to Invest in Real Estate'</a>. Read now
                and make informed investment decisions.
              </p>

              {/* <p>Tags:</p>
              <div className="tags flex flex-wrap gap-3">
                <span className="px-4 py-2 border border-gray-800 rounded-2xl">
                  A Rich Historical Tapestry
                </span>
                <span className="px-4 py-2 border border-gray-800 rounded-2xl">
                  Architectural Excellence
                </span>
                <span className="px-4 py-2 border border-gray-800 rounded-2xl">
                  Design
                </span>
                <span className="px-4 py-2 border border-gray-800 rounded-2xl">
                  Elevated Lifestyle
                </span>
                <span className="px-4 py-2 border border-gray-800 rounded-2xl">
                  Connectivity
                </span>
                <span className="px-4 py-2 border border-gray-800 rounded-2xl">
                  Premium Investor
                </span>
                <span className="px-4 py-2 border border-gray-800 rounded-2xl">
                  Unique Opportunity
                </span>
              </div> */}
            </div>
          </div>
        </div>
      </section>
      <Projects />
      <Footer />
      <Whatsapp />
    </main>
  );
}
