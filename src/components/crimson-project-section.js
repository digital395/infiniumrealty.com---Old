import Image from "next/image";
import Link from "next/link";
import CallIcon from "./icons/call-icon";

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
        <span className="text-gray-500">Crimson Crest</span>
      </div>

      <div className="container mx-auto w-full flex flex-col lg:flex-row px-4 py-4 items-center lg:items-start justify-center gap-4">
        <div className="flex flex-col gap-4 w-full lg:w-[40%] lg:gap-7 items-center">
          <div></div>
          <Image
            src="/images/projects/crimson/crimson-logo.png"
            width={843}
            height={827}
            alt="Crimson Project Image"
            className="w-2/3 md:w-1/2"
            quality={100}
          />
          <p className="text-2xl text-center">
            Elevate to an Astounding
            <br className="hidden lg:block" />
            Lifestyle
          </p>
          <p className="text-xl text-center rounded-2xl border border-gray-500 px-3 py-2">
            Spacious 2 & 3 BHK Apartments
          </p>
          <div className="flex gap-3 opacity-70 justify-center text-[18px] text-black w-full">
            <span className="rounded-2xl border border-gray-500 px-3 py-2">
              Area: 1.50 Acres
            </span>
            <span className="rounded-2xl border border-gray-500 px-3 py-2">
              No. of Units: 130
            </span>
          </div>
          <div className="flex flex-col gap-1 text-center">
            {/* <div className="flex md:flex-row flex-col gap-4">
              <div className="bg-gray-300 py-2 px-4 text-sm">
                Market Price - Rs.<span className="line-through ">8000/Sqft</span>
              </div>
              <div className="bg-black text-white py-2 px-4 text-sm">
                Infinium Price - Rs.
                <span className="line-through ">6500/Sqft</span>
              </div>
              <div className="primary-btn text-white py-2 px-4 text-sm">
                Launch Offer Price - Rs.5999/Sqft
              </div>
            </div> */}
            <span className="py-1 px-2 text-xl mt-2">
              <span className="text-[#6b422f]">Price:</span> Rs.85 Lacs Onwards*
            </span>
            {/* <p className="py-1 px-2 text-black text-sm">
              Valid for First 20 Bookings Only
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
          <span className="text-sm">Rera ID: TN/11/Building/0478/2024</span>

          <div className="relative">
            <img
              src="/images/projects/crimson/Block-view.jpg"
              className="object-cover object-left-top max-h-[600px] w-[100%]"
            />
            <div className="absolute right-0 bottom-0 px-2 py-1 bg-black/60 text-white">
              Model Apartment Available
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-center">
            <Link
              href="/Infinium-crimson-crest-brochure.pdf"
              className="primary-btn py-2 px-4"
              target="_blank"
            >
              Download Brochure
            </Link>
            <Link
              href="https://www.youtube.com/watch?v=wOT_hFWXJZE"
              className="primary-btn py-2 px-4"
              target="_blank"
            >
              Walkthrough Video
            </Link>
            <Link
              href="https://www.youtube.com/watch?v=k7zHCA1nJEo"
              className="primary-btn py-2 px-4"
              target="_blank"
            >
              Model House Video
            </Link>
            <Link
              href="https://www.youtube.com/watch?v=Xc8ySsp_Psk"
              className="primary-btn py-2 px-4"
              target="_blank"
            >
              Top Reasons Video
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
