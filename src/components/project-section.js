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
        <span className="text-gray-500">Central 16</span>
      </div>

      <div className="container mx-auto w-full flex flex-col lg:flex-row px-4 items-center lg:items-start justify-center gap-4">
        <div className="flex flex-col gap-4 w-full lg:w-[40%] lg:gap-8 items-center lg:pt-4">
          <div></div>
          {/* <p className="leading-normal text-2xl lg:text-3xl font-mono">Launching</p> */}
          <Image
            src="/images/projects/central-16/central-16-main-logo.png"
            width={443}
            height={127}
            alt="Central 16"
            className="w-2/3"
            quality={0}
          />
          <p className="text-2xl text-center">
            Make the Historic Central Studios <br className="hidden lg:block" />{" "}
            Where Movie Legends were made.
          </p>
          <p className="text-xl text-center rounded-2xl border border-gray-500 px-3 py-2">
            4 BHK Ultra Luxurious Villas
          </p>
          <div className="flex gap-3 opacity-70 justify-center text-[18px] text-black w-full">
            <span className="rounded-2xl border border-gray-500 px-3 py-2">
              Area: 1.42 Acres
            </span>
            <span className="rounded-2xl border border-gray-500 px-3 py-2">
              No. of Units: 16
            </span>
          </div>
          <div className="flex text-xl font-bold">
            {/* <span className="py-1 px-2"><span className="text-[#6b422f] block">Price</span> <span className="line-through">4.32 Crs</span></span> */}
            <span className="py-1 px-2">
              <span className="text-[#6b422f]">Price:</span> Rs.5.5 Crs* (All Inclusive + Registration)
            </span>
          </div>
          <p className="py-2 px-4 border border-gray-500 rounded-2xl self-center font-semibold">
            <span className="flex gap-2 items-center text-2xl">
              <CallIcon fill="#6b422f" />
              <span className="py-1 px-2">+91 97870 10000</span>
            </span>
          </p>
        </div>
        <div className="flex flex-col items-center gap-6 w-full lg:w-[60%]">
          <span className="text-sm">Rera ID: TN/11/building/00261/2023</span>
          <div className="relative">
            <img
              src="/images/projects/central-16/Villa.jpg"
              className="object-cover object-left-top max-h-[600px] w-[100%]"
            />
            <div className="absolute right-0 bottom-0 px-2 py-1 bg-black/60 text-white">
              Actual Image
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-center">
            <Link
              href="/Central_16_Brochure.pdf"
              className="primary-btn py-2 px-4"
              target="_blank"
            >
              Download Brochure
            </Link>
            <Link
              href="https://www.youtube.com/watch?v=FIgmQ9HRPxQ"
              className="primary-btn py-2 px-4"
              target="_blank"
            >
              Walkthrough Video
            </Link>
            <Link
              href="https://youtu.be/hbAu859RSXI?feature=shared"
              className="primary-btn py-2 px-4"
              target="_blank"
            >
              Project Highlights
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
