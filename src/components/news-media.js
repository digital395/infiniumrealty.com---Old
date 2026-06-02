import Image from "next/image";
import Link from "next/link";

export default function () {
  return (
    <section className="mt-14">
      <div className="w-full relative h-[15px] lg:h-[74px] p-0 m-0">
        <Image
          src="/images/building-bg.png"
          fill={true}
          className="object-contain"
        />
      </div>

      <div className="bg-gray-100 m-0 w-full">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 items-start py-14 px-4 gap-8">
          {/* Title */}
          <div className="lg:col-span-3">
            <h3 className="text-3xl sm:text-4xl text-center capitalize blue-text">
              Blogs
            </h3>
          </div>

          <div className="card overflow-hidden rounded-md shadow-md flex flex-col bg-white">
            <Link
              href={
                "/blogs/this-is-what-your-best-life-in-coimbatore-looks-like-and-it-starts-at-rs97-lakhs"
              }
              className="relative w-full aspect-[4/3]"
            >
              <Image
                src="/images/blogs/altitude/altitude1x1.webp"
                fill
                alt="this-is-what-your-best-life-in-coimbatore-looks-like-and-it-starts-at-rs97-lakhs"
                className="object-cover object-top"
              />
            </Link>
            <div className="flex flex-col gap-2 py-3">
              <Link
                href={
                  "/blogs/this-is-what-your-best-life-in-coimbatore-looks-like-and-it-starts-at-rs97-lakhs"
                }
              >
                <h6 className="text-lg sm:text-xl text-black px-4">
                  This Is What Your Best Life in Coimbatore Looks Like. And It
                  Starts at ₹97 Lakhs
                </h6>
              </Link>
              <p className="text-xs text-gray-400 px-4">
                May 16th 2026 - Infinium
              </p>
            </div>
          </div>

          <div className="card overflow-hidden rounded-md shadow-md flex flex-col bg-white">
            <Link
              href={
                "/blogs/coimbatore-has-been-waiting-for-this-infinium-altitude-on-sathy-main-road-isfinally-here"
              }
              className="relative w-full aspect-[4/3]"
            >
              <Image
                src="/images/blogs/altitude/2altitude1x1.webp"
                fill
                alt="infinium-central-16-luxury-premium-mediterranean-style-villas-coimbatore"
                className="object-cover object-top"
              />
            </Link>
            <div className="flex flex-col gap-2 py-3">
              <Link
                href={
                  "/blogs/coimbatore-has-been-waiting-for-this-infinium-altitude-on-sathy-main-road-isfinally-here"
                }
              >
                <h6 className="text-lg sm:text-xl text-black px-4">
                  Coimbatore Has Been Waiting for This. Infinium Altitude on
                  Sathy Main Road Is Finally Here
                </h6>
              </Link>
              <p className="text-xs text-gray-400 px-4">
                May 15th 2026 - Infinium
              </p>
            </div>
          </div>

          <div className="card overflow-hidden rounded-md shadow-md flex flex-col bg-white">
            <Link
              href={
                "/blogs/infinium-central-16-luxury-premium-mediterranean-style-villas-coimbatore"
              }
              className="relative w-full aspect-[4/3]"
            >
              <Image
                src="/images/blogs/award-mobile.jpeg"
                fill
                alt="infinium-central-16-luxury-premium-mediterranean-style-villas-coimbatore"
                className="object-cover object-top"
              />
            </Link>
            <div className="flex flex-col gap-2 py-3">
              <Link
                href={
                  "/blogs/infinium-central-16-luxury-premium-mediterranean-style-villas-coimbatore"
                }
              >
                <h6 className="text-lg sm:text-xl text-black px-4">
                  Infinium Central 16: Luxury, Premium & Mediterranean Style
                  Villas in Coimbatore
                </h6>
              </Link>
              <p className="text-xs text-gray-400 px-4">
                January 30th 2026 - Infinium
              </p>
            </div>
          </div>




          
          {/** 
          <div className="card overflow-hidden rounded-md shadow-md flex flex-col bg-white">
            <Link
              href={"/blogs/why-nri-coimbatore-real-estate"}
              className="relative w-full aspect-[4/3]"
            >
              <Image
                src="/images/blogs/infinium-blog471.jpg"
                fill
                alt="why-nri-coimbatore-real-estate"
                className="object-cover object-top"
              />
            </Link>
            <div className="flex flex-col gap-2 py-3">
              <Link href={"/blogs/why-nri-coimbatore-real-estate"}>
                <h6 className="text-lg sm:text-xl text-black px-4">
                  Why NRI Investment in Coimbatore Real Estate Is Growing
                  Rapidly
                </h6>
              </Link>
              <p className="text-xs text-gray-400 px-4">
                December 22nd 2025 - Infinium
              </p>
            </div>
          </div>

          <div className="card overflow-hidden rounded-md shadow-md flex flex-col bg-white">
            <Link
              href={"/blogs/transport-connectivity"}
              className="relative w-full aspect-[4/3]"
            >
              <Image
                src="/images/blogs/mobile-connectivity.jpg"
                fill
                alt="Myth vs Reality"
                className="object-cover object-top"
              />
            </Link>
            <div className="flex flex-col gap-2 py-3">
              <Link href={"/blogs/transport-connectivity"}>
                <h6 className="text-lg sm:text-xl text-black px-4">
                  Top Upcoming Developments Shaping the Next Chapter for
                  Coimbatore
                </h6>
              </Link>
              <p className="text-xs text-gray-400 px-4">
                November 22nd 2025 - Infinium
              </p>
            </div>
          </div>

      

          <div className="card overflow-hidden rounded-md shadow-md flex flex-col bg-white">
            <Link
              href={"/blogs/transport-connectivity"}
              className="relative w-full aspect-[4/3]"
            >
              <Image
                src="/images/blogs/lotus-final-392.jpg"
                fill
                alt="Myth vs Reality"
                className="object-cover object-top"
              />
            </Link>
            <div className="flex flex-col gap-2 py-3">
              <Link href={"/blogs/lotus-meadows"}>
                <h6 className="text-lg sm:text-xl text-black px-4">
                  The Grand Launch of Lotus Meadows: A New Chapter in Coimbatore
                  Living
                </h6>
              </Link>
              <p className="text-xs text-gray-400 px-4">
                September 12 2025 - Infinium
              </p>
            </div>
          </div>
*/}

          {/* Blog Card 1 */}
          {/*  <div className="card overflow-hidden rounded-md shadow-md flex flex-col bg-white">
            <Link
              href={"/blogs/myth-vs-reality"}
              className="relative w-full aspect-[4/3]"
            >
              <Image
                src="/images/blogs/myth.jpg"
                fill
                alt="Myth vs Reality"
                className="object-cover object-top"
              />
            </Link>
            <div className="flex flex-col gap-2 py-3">
              <Link href={"/blogs/myth-vs-reality"}>
                <h6 className="text-lg sm:text-xl text-black px-4">
                  Myth vs Reality: What You Need to Know Before Buying an
                  Apartment - An Infinium Perspective
                </h6>
              </Link>
              <p className="text-xs text-gray-400 px-4">
                August 25 2025 - Infinium
              </p>
            </div>
          </div>*/}

          {/* Blog Card 2 */}
          {/*  <div className="card overflow-hidden rounded-md shadow-md flex flex-col bg-white">
            <Link
              href={
                "/blogs/top-5-reasons-why-you-should-invest-in-coimbatore-real-estate"
              }
              className="relative w-full aspect-[4/3]"
            >
              <Image
                src="/images/blogs/top_5_reasons_to_invest_in_cbe.jpg"
                fill
                alt="Top 5 Reasons"
                className="object-cover object-top"
              />
            </Link>
            <div className="flex flex-col gap-2 py-3">
              <Link
                href={
                  "/blogs/top-5-reasons-why-you-should-invest-in-coimbatore-real-estate"
                }
              >
                <h6 className="text-lg sm:text-xl text-black px-4">
                  Top 5 - Reasons Why You Should Invest in Coimbatore Real
                  Estate
                </h6>
              </Link>
              <p className="text-xs text-gray-400 px-4">
                April 24 2023 - Infinium
              </p>
            </div>
          </div>

           Blog Card 3 
          <div className="card overflow-hidden rounded-md shadow-md flex flex-col bg-white">
            <Link
              href="/blogs/sky-high-living-exclusive-living-for-those-who-demand-the-best"
              className="relative w-full h-0 pb-[75%]" // 4:3 aspect ratio, this ensures the image scales responsively
            >
              <Image
                src="/images/blogs/cropsky9.jpg"
                layout="fill"
                objectFit="cover"
                alt="Sky High Living"
                className="object-cover object-top" // Ensures the image covers the container without distortion
              />
            </Link>
            <div className="flex flex-col gap-2 py-3">
              <Link href="/images/blogs/cropsky9.jpg">
                <h6 className="text-lg sm:text-xl text-black px-4 sm:px-6">
                  Sky High Living: Exclusive Living for those who demand the
                  Best
                </h6>
              </Link>
              <p className="text-xs text-gray-400 px-4 sm:px-6">
                Nov 29 2024 - Infinium
              </p>
            </div>
          </div>
*/}
          {/* Button */}
          <div className="flex items-center justify-center lg:col-span-3">
            <Link href={"/blogs"} className="primary-btn px-4 py-2 rounded-md">
              Read More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
