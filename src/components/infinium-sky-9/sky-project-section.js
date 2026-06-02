import Image from "next/image";
import Link from "next/link";
import CallIcon from "../icons/call-icon";
import Location from "../icons/location";
import Clubhouse from "../icons/clubhouse";
import Bedroom from "../icons/bedroom";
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
        <span className="text-gray-500">Infinium Sky 9</span>
      </div>

      <div className="container mx-auto w-full lg:flex flex-col lg:flex-row px-4 py-4 items-center lg:items-start justify-center gap-4 hidden">
        <div className="flex flex-col gap-4 w-full lg:w-[40%] lg:gap-7 items-center">
          <div></div>
          <Image
            src="/images/projects/sky-9/sky-9-logo.png"
            width={843}
            height={827}
            alt="sky-9 Logo"
            className="w-2/3 md:w-1/2"
            quality={100}
          />
          <p className="text-2xl capitalize text-center">
            Your Every Wish, Granted
          </p>
          <p className="py-2 px-4 border border-gray-500 rounded-2xl self-center font-semibold">
            <span className="flex gap-2 items-center text-xl">
              <Location fill="#6b422f" />
              <span className="py-1 px-2">
                2 mins off Avinashi Road, Goldwins
              </span>
            </span>
          </p>
          {/* <p className="text-xl text-center rounded-2xl border border-gray-500 px-3 py-2">
            2 & 3 BHK Apartments
          </p> */}
          <div className="flex flex-col md:flex-row gap-3 opacity-70 justify-center text-[18px] text-black">
            <span className="rounded-2xl border border-gray-500 px-3 py-2">
              216 Units – 2.16 Acres
            </span>
            <span className="rounded-2xl border border-gray-500 px-3 py-2">
              35 Lifestyle Amenities
            </span>
          </div>
          <p className="text-[18px] text-center rounded-2xl border border-gray-500 px-3 py-2 text-black opacity-70">
            10,000 sq.ft Clubhouse - Biggest & Best
          </p>
          <div className="flex flex-col items-center text-xl w-full">
            <span className="py-1 px-2 font-bold">
              <span className="text-[#6b422f]">Price:</span> Rs. 80 Lacs
              Onwards*
            </span>
            {/* <div className="flex md:flex-row flex-col text-base">
              <div className="bg-gray-300 text-black text-center py-1 px-4 border-b md:border-b-0 md:border-r border-[#B38150]">
                Location Price <br />
                <span className="line-through font-semibold">
                  Rs.8000/Sq.ft
                </span>
              </div>
              <div className="bg-gray-300 text-black text-center py-1 px-4 border-b md:border-b-0 md:border-r border-[#B38150]">
                Infinium Price
                <br />
                <span className="line-through font-semibold">
                  Rs.6000/Sq.ft
                </span>
              </div>
              <div className="bg-gray-300 font-semibold text-center text-[#B38150] py-1 px-4">
                Launch Offer <br />
                <span className="text-[#211786] text-lg">Rs.5999/Sq.ft</span>
              </div>
            </div> */}
            {/* <p className="text-sm font-bold">
              Valid for First 30 Bookings Only
            </p> */}
          </div>
          <p className="py-2 px-4 border border-gray-500 rounded-2xl self-center font-semibold">
            <span className="flex gap-2 items-center text-2xl">
              <CallIcon fill="#6b422f" />
              <span className="py-1 px-2">+91 97870 10000</span>
            </span>
          </p>
        </div>
        <div className="flex flex-col items-center gap-6 w-full lg:w-[60%]">
          <span className="text-sm">Rera ID: TN/11/Building/0515/2024</span>
          <div className="relative">
            <img
              src="/images/projects/sky-9/Elevation/Street-View.jpg"
              className="object-cover object-center max-h-[600px] w-[100%]"
            />
            <div className="absolute right-0 bottom-0 px-2 py-1 bg-black/60 text-white">
              Model Apartment Available
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-center">
            <Link
              href="/SKY-9-E-BROCHURE.pdf"
              className="primary-btn py-2 px-4"
              target="_blank"
            >
              Download Brochure
            </Link>
            <Link
              href="https://www.youtube.com/watch?v=wYwBb8rxVRA"
              className="primary-btn py-2 px-4"
              target="_blank"
            >
              Walkthrough Video
            </Link>
            {/* <Link
              href="https://www.youtube.com/watch?v=k7zHCA1nJEo"
              className="primary-btn py-2 px-4"
              target="_blank"
            >
              Model House Video
            </Link>*/}
            <Link
              href="https://www.youtube.com/watch?v=I_KSJn4h_yg"
              className="primary-btn py-2 px-4"
              target="_blank"
            >
              Top Reasons Video
            </Link>
            <Link
              href="https://www.youtube.com/watch?v=VI0f2fNY2Ug"
              className="primary-btn py-2 px-4"
              target="_blank"
            >
              Model House Video
            </Link>
          </div>
        </div>
      </div>
      <div className="container mx-auto w-full lg:hidden flex flex-col lg:flex-row px-4 py-4 items-center lg:items-start justify-center gap-4">
        <div className="flex flex-col gap-4 w-full items-center">
          <div></div>
          <Image
            src="/images/projects/sky-9/sky-9-logo.png"
            width={843}
            height={827}
            alt="sky-9 Logo"
            className="w-2/3 md:w-1/2"
            quality={100}
          />
          <p className="text-2xl text-center">
            Sky-High Celebrations, Lifetime Memories
          </p>
          <span className="text-sm">Rera ID: TN/11/Building/0515/2024</span>
          <div className="relative">
            <img
              src="/images/projects/sky-9/Elevation/Street-View.jpg"
              className="object-cover object-center max-h-[600px] w-[100%]"
            />
            <div className="absolute right-0 bottom-0 px-2 py-1 bg-black/60 text-white">
              Model Apartment Available
            </div>
          </div>
          <div className="w-full flex flex-col items-start">
            <p className="w-full py-4 border-b border-gray-400 font-semibold">
              <span className="flex gap-2 items-center text-xl">
                <Location fill="#6b422f" />
                <span className="py-2 px-1">
                  2 mins off Avinashi Road, Goldwins
                </span>
              </span>
            </p>
            {/* <p className="w-full py-4 border-b border-gray-400 font-normal">
              <span className="flex gap-2 items-start text-xl">
                <Bedroom fill="#6b422f" />
                <span className="py-2 px-2">
                  2 & 3 BHK Apartments - 9 Floors
                </span>
              </span>
            </p> */}
            <p className="w-full py-4 border-b border-gray-400 font-normal">
              <span className="flex gap-2 items-start text-xl">
                <Apartment fill="#6b422f" />
                <span className="py-2 px-2">216 Units – 2.16 Acres</span>
              </span>
            </p>
            <p className="w-full py-4 border-b border-gray-400 font-normal">
              <span className="flex gap-2 items-start text-xl">
                <Amenities fill="#6b422f" />
                <span className="py-2 px-2">35 Lifestyle Amenities</span>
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
            <p className="w-full py-4 font-semibold">
              <span className="flex gap-2 items-center text-xl">
                <Rupee fill="#6b422f" />
                <span className="py-2 px-2">
                  80 Lacs Onwards*
                  {/* <span className="flex text-lg font-bold">
                Valid for First 30 Bookings Only
              </span> */}
                </span>
              </span>
            </p>
            {/* <div className="items-center w-full border-b border-gray-400 flex flex-col">
              <div className="flex w-full items-center justify-stretch text-sm">
                <div className="bg-gray-300 text-black text-center border-r border-[#B38150] whitespace-nowrap py-1 px-4 ">
                  Location Price <br />
                  <span className="line-through font-semibold ">
                    Rs.8000/Sq.ft
                  </span>
                </div>
                <div className="bg-gray-300 text-black text-center border-r border-[#B38150] py-1 px-4 ">
                  Infinium Price
                  <br />
                  <span className="line-through font-semibold">
                    Rs.6000/Sq.ft
                  </span>
                </div>
                <div className="bg-gray-300 font-semibold text-center text-[#B38150] py-1 px-4">
                  Launch Offer <br />
                  <span className="text-[#211786] text-sm">
                    Rs.5999/Sq.ft
                  </span>
                </div>
              </div>
              <span className="flex text-sm py-2 font-bold">
                Valid for First 30 Bookings Only
              </span>
            </div> */}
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
              href="/SKY-9-E-BROCHURE.pdf"
              className="primary-btn py-2 px-2"
              target="_blank"
            >
              Download Brochure
            </Link>
            <Link
              href="https://www.youtube.com/watch?v=wYwBb8rxVRA"
              className="primary-btn py-2 px-2"
              target="_blank"
            >
              Walkthrough Video
            </Link>
            <Link
              href="https://www.youtube.com/watch?v=I_KSJn4h_yg"
              className="primary-btn py-2 px-2"
              target="_blank"
            >
              Top Reasons Video
            </Link>
            <Link
              href="https://www.youtube.com/watch?v=VI0f2fNY2Ug"
              className="primary-btn py-2 px-2"
              target="_blank"
            >
              Model House Video
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
