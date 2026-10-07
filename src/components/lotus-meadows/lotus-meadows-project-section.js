import Image from "next/image";
import Link from "next/link";
import CallIcon from "../icons/call-icon";
import Location from "../icons/location";
import Clubhouse from "../icons/clubhouse";
import Amenities from "../icons/amenities";
import Apartment from "../icons/apartment";
import Rupee from "../icons/rupee";

export default function () {
  return (
    <section className="bg-[#e4e0dc] relative mb-[5px] py-4">
      <div className="container mx-auto flex gap-4 px-4 py-4 items-start justify-start ">
        <Link className="underline" href={"/"}>
          Home
        </Link>{" "}
        &gt;
        <Link className="underline" href={"/projects"}>
          Projects
        </Link>{" "}
        &gt;
        <span className="text-gray-500">Infinium Lotus Meadows</span>
      </div>

      {/* For Desktop view */}
      <div className="hidden container mx-auto w-full lg:flex flex-col lg:flex-row px-4 py-4 items-center lg:items-start justify-center gap-4">
        <div className="flex flex-col gap-4 w-full lg:w-[40%] lg:gap-7 items-center">
          <div></div>
          <Image
            src="/images/projects/lotus-meadows/logo.png"
            width={943}
            height={927}
            alt="Lotus Meadows Logo"
            className="w-2/3 md:w-2/3"
            quality={100}
          />
          <p className="text-2xl capitalize text-center">
            Life & Serenity in Full Bloom
          </p>
          <p className="py-2 px-4 border border-gray-500 rounded-2xl self-center font-semibold">
            <span className="flex gap-2 items-center text-xl">
              <Location fill="#6b422f" />
              <span className="py-1 px-2 text-2xl">Saravanampatti</span>
            </span>
          </p>
          <div className="flex flex-col md:flex-row gap-3 opacity-70 justify-center text-[18px] text-black">
            <span className="rounded-2xl border border-gray-500 px-3 py-2">
              104 Units – 4.21 Acres
            </span>
            <span className="rounded-2xl border border-gray-500 px-3 py-2">
              50+ Lifestyle Amenities
            </span>
          </div>
          <p className="text-[18px] text-center rounded-2xl border border-gray-500 px-3 py-2 text-black opacity-70">
            3 & 4 BHK Lifestyle Villas from{" "}
            <span className="font-bold">Rs.1.99 Crs</span> Onwards*
          </p>
          <p className="text-[18px] text-center rounded-2xl border border-gray-500 px-3 py-2 text-black opacity-70">
            2 & 3 BHK Apartment from{" "}
            <span className="font-bold">Rs.99 Lacs</span> Onwards*
          </p>
          {/* <p className="text-center text-xl w-full py-1 px-2 font-bold">
            <span className="text-[#6b422f]">Price:</span> Rs. 72 Lacs Onwards*
          </p> */}
          <p className="py-2 px-4 border border-gray-500 rounded-2xl self-center font-semibold">
            <span className="flex gap-2 items-center text-2xl">
              <CallIcon fill="#6b422f" />
              <span className="py-1 px-2">+91 97870 10000</span>
            </span>
          </p>
        </div>
        <div className="flex flex-col items-center gap-6 w-full lg:w-[60%]">
          <span className="text-sm">Rera ID: TN/11/Building/0241/2025</span>
          <div className="relative">
            <Image
              src="/images/new-banner/Infinium-web-banner-30-7-02.jpg"
              alt="Infinium Banner"
              width={1200} // adjust based on actual layout
              height={600}
              className="object-cover object-center w-full max-h-[600px]"
              priority // Optional: forces immediate loading
              quality={75} // Lower quality (default is 75); reduce to 60–70 for faster load
            />

            <div className="absolute right-0 bottom-0 px-2 py-1 bg-black/60 text-white">
              Model Villa Available
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-center">
            <Link
              href="/lotus-final-e-brochure.pdf"
              className="primary-btn py-2 px-4"
              target="_blank"
            >
              Download Brochure
            </Link>
            <Link
              href="https://youtu.be/GHRNjkMfec0?si=lH6MbS7p2-d4BC8a"
              className="primary-btn py-2 px-4"
              target="_blank"
            >
              Walkthrough Video
            </Link>
            <Link
              href="https://youtu.be/AV05jyE_8PU"
              className="primary-btn py-2 px-4"
              target="_blank"
            >
              Top Reasons Video
            </Link>
            <Link
              href="https://youtu.be/XoAAWNjV8gU"
              className="primary-btn py-2 px-4"
              target="_blank"
            >
              Model House Video
            </Link>
          </div>
        </div>
      </div>

      {/* For mobile view */}
      <div className="lg:hidden container mx-auto w-full flex flex-col lg:flex-row px-4 py-4 items-center lg:items-start justify-center gap-4">
        <div className="flex flex-col gap-4 w-full items-center">
          <div></div>
          <Image
            src="/images/projects/lotus-meadows/logo.png"
            width={843}
            height={827}
            alt="sky-9 Logo"
            className="w-2/3 md:w-1/2"
            quality={100}
          />
          <p className="text-2xl text-center">Life & Serenity in Full Bloom</p>
          <span className="text-sm">Rera ID: TN/11/Building/0241/2025</span>
          <div className="relative">
            <img
              src="/images/new-banner/Infinium-web-banner-30-7-02.jpg"
              className="object-cover object-center max-h-[600px] w-[100%]"
            />
            <div className="absolute right-0 bottom-0 px-2 py-1 bg-black/60 text-white">
              Model Villa Available
            </div>
          </div>
          <div className="w-full flex flex-col items-start">
            <p className="w-full py-4 border-b border-gray-400 font-semibold">
              <span className="flex gap-2 items-center text-xl">
                <Location fill="#6b422f" />
                <span className="py-2 px-1 text-2xl">Saravanampatti</span>
              </span>
            </p>
            <p className="w-full py-4 border-b border-gray-400 font-normal">
              <span className="flex gap-2 items-start text-xl">
                <Apartment fill="#6b422f" />
                <span className="py-2 px-2">104 Units – 4.21 Acres</span>
              </span>
            </p>
            <p className="w-full py-4 border-b border-gray-400 font-normal">
              <span className="flex gap-2 items-start text-xl">
                <Amenities fill="#6b422f" />
                <span className="py-2 px-2">50+ Lifestyle Amenities</span>
              </span>
            </p>
            <p className="w-full py-4 border-b border-gray-400 font-normal">
              <span className="flex gap-2 items-center text-xl">
                <Clubhouse fill="#6b422f" />
                <span className="py-2 px-2">
                  10,000 sq.ft Clubhouse - Biggest & Best
                </span>
              </span>
            </p>
            <p className="text-[18px] text-center rounded-2xl border border-gray-500 px-3 my-4 py-2 text-black opacity-70">
              3 & 4 BHK Lifestyle Villas from{" "}
              <span className="font-bold">Rs.1.43 Crs</span> Onwards*
            </p>
            <p className="text-[18px] text-center rounded-2xl border border-gray-500 px-3 py-2 text-black opacity-70">
              2 & 3 BHK Apartment from{" "}
              <span className="font-bold">Rs.80 Lacs</span> Onwards*
            </p>
            {/* <p className="text-center text-xl w-full py-1 px-2 font-bold">
            <span className="text-[#6b422f]">Price:</span> Rs. 72 Lacs Onwards*
          </p> */}
          </div>
          <p className="py-2 px-4 border border-gray-500 rounded-2xl self-center font-semibold">
            <span className="flex gap-2 items-center text-2xl">
              <CallIcon fill="#6b422f" />
              <span className="py-2 px-3">+91 97870 10000</span>
            </span>
          </p>
        </div>
        <div className="flex flex-col items-center gap-6 w-full lg:w-[60%]">
          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-2 items-center justify-center">
            <Link
              href="/lotus-final-e-brochure.pdf"
              className="primary-btn py-2 px-2"
              target="_blank"
            >
              Download Brochure
            </Link>
            <Link
              href="https://youtu.be/GHRNjkMfec0?si=lH6MbS7p2-d4BC8a"
              className="primary-btn py-2 px-2"
              target="_blank"
            >
              Walkthrough Video
            </Link>
            <Link
              href="https://youtu.be/AV05jyE_8PU"
              className="primary-btn py-2 px-4"
              target="_blank"
            >
              Top Reasons Video
            </Link>
            <Link
              href="https://youtu.be/XoAAWNjV8gU"
              className="primary-btn py-2 px-4"
              target="_blank"
            >
              Model House Video
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
