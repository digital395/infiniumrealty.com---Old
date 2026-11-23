import Image from "next/image";
import Link from "next/link";
import CallIcon from "../icons/call-icon";
import Location from "../icons/location";
import Clubhouse from "../icons/clubhouse";
import Amenities from "../icons/amenities";
import Apartment from "../icons/apartment";
import QueryForm from "../query-form";
import { useState } from "react";

export default function () {
  const [showPopup, setShowPopup] = useState(false);

  const handleBrochureSuccess = () => {
    const downloadLink = document.createElement("a");
    downloadLink.href = "/harmony-e-brochure.pdf";
    downloadLink.download = "harmony-e-brochure.pdf";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    setShowPopup(false);
  };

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
        <span className="text-gray-500">Infiniumn Harmony</span>
      </div>

      {/* For Desktop view */}
      <div className="hidden container mx-auto w-full lg:flex flex-col lg:flex-row px-4 py-2 items-center lg:items-start justify-center gap-4">
        <div className="flex flex-col gap-4 w-full lg:w-[40%] lg:gap-7 items-center">
          <Image
            src="/images/projects/harmony/logo.png"
            width={943}
            height={927}
            alt="Infiniumn Harmony Logo"
            className="w-2/3 md:w-2/3"
            quality={100}
          />
          <p className="text-2xl capitalize text-center">
            Where Life Finds Its Own Rhythm{" "}
          </p>
          <p className="py-2 px-4 border border-gray-500 rounded-xl self-center font-semibold">
            <span className="flex gap-2 items-center text-xl">
              <Location fill="#6b422f" />
              <span className="py-1 px-2 text-xl">
                Off.Avinashi Road, opp. Reeds World School
              </span>
            </span>
          </p>
          <div className="flex flex-col md:flex-row gap-3 opacity-70 justify-center text-[16px] text-black">
            <span className="rounded-2xl border border-gray-500 px-3 py-2">
              90 Units - 3.22 Acres
            </span>
            <span className="rounded-2xl border border-gray-500 px-3 py-2">
              50 Lifestyle Amenities
            </span>
          </div>
          <div className="flex flex-col md:flex-row gap-3 opacity-70 justify-center text-[16px] text-black">
            <span className="rounded-2xl border border-gray-500 px-3 py-2">
              55 Apartments + 35 Villas{" "}
            </span>
            <span className="rounded-2xl border border-gray-500 px-3 py-2">
              3 BHK Villas from <span className="font-bold">2.40 Crs</span>{" "}
              Onwards*
            </span>
          </div>

          <p className="text-[16px] text-center rounded-2xl border border-gray-500 px-3 py-2 text-black opacity-70">
            3 BHK Apartments from <span className="font-bold">1.10 Crs</span>{" "}
            Onwards*
          </p>
          {/* <p className="text-center text-xl w-full py-1 px-2 font-bold">
            <span className="text-[#6b422f]">Price:</span> Rs. 72 Lacs Onwards*
          </p> */}
          <p className="py-2 px-4 border border-gray-500 rounded-2xl self-center font-semibold">
            <span className="flex gap-2 items-center text-xl">
              <CallIcon fill="#6b422f" />
              <span className="py-1 px-2">+91 97870 10000</span>
            </span>
          </p>
        </div>
        <div className="flex flex-col items-center gap-6 w-full lg:w-[60%] py-5">
           <span className="text-sm">Rera ID: TNRERA/11/BLG/0373/2026</span>
          <div className="relative">
            <Image
              src="/images/projects/harmony/hero2.webp"
              alt="Infinium Banner"
              width={1200} // adjust based on actual layout
              height={600}
              className="object-cover object-center w-full max-h-[600px]"
              priority // Optional: forces immediate loading
              quality={75} // Lower quality (default is 75); reduce to 60–70 for faster load
            />
          </div>
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-center">
            <button
              type="button"
              onClick={() => setShowPopup(true)}
              className="primary-btn py-2 px-4"
            >
              Download Brochure
            </button>
            <Link
              href="https://www.youtube.com/watch?v=hOExZWGLkLU"
              className="primary-btn py-2 px-4"
              target="_blank"
            >
              Walkthrough Video
            </Link>
          </div>
        </div>
      </div>

      {/* For mobile view */}
      <div className="lg:hidden container mx-auto w-full flex flex-col lg:flex-row px-4 py-4 items-center lg:items-start justify-center gap-4">
        <div className="flex flex-col gap-4 w-full items-center">
          <div></div>
          <Image
            src="/images/projects/harmony/logo.png"
            width={843}
            height={827}
            alt="Infiniumn Harmony Logo"
            className="w-2/3 md:w-1/2"
            quality={100}
          />
          <p className="text-2xl text-center">
            Where Life Finds Its Own Rhythm
          </p>
           <span className="text-sm">Rera ID: TNRERA/11/BLG/0373/2026</span>
          <div className="relative">
            <img
              src="/images/projects/harmony/hero2.webp"
              className="object-cover object-center max-h-[600px] w-[100%]"
            />
          </div>
          <div className="w-full flex flex-col items-start">
            <p className="w-full py-4 border-b border-gray-400 font-semibold">
              <span className="flex gap-2 items-center text-xl">
                <Location fill="#6b422f" />
                <span className="py-2 px-1 text-2xl">
                  Off.Avinashi Road, opp. Reeds World School
                </span>
              </span>
            </p>
            <p className="w-full py-4 border-b border-gray-400 font-normal">
              <span className="flex gap-2 items-start text-xl">
                <Apartment fill="#6b422f" />
                <span className="py-2 px-2">90 Units - 3.22 Acres</span>
              </span>
            </p>
            <p className="w-full py-4 border-b border-gray-400 font-normal">
              <span className="flex gap-2 items-start text-xl">
                <Amenities fill="#6b422f" />
                <span className="py-2 px-2">50 Lifestyle Amenities</span>
              </span>
            </p>
            <div className="flex w-full flex-col items-center">
              <p className="text-[18px] text-center rounded-2xl border border-gray-500 px-3 my-4 py-2 text-black opacity-70">
                3 BHK Villas from <span className="font-bold">3.2 Crs</span>{" "}
                Onwards*
              </p>

              <p className="text-[18px] text-center rounded-2xl border border-gray-500 px-3 py-2 text-black opacity-70">
                3 BHK Apartments from{" "}
                <span className="font-bold">1.10 Crs</span> Onwards*
              </p>
            </div>
          </div>
          <p className="py-2 px-4 border border-gray-500 rounded-2xl self-center font-semibold text">
            <span className="flex gap-2 items-center text-2xl">
              <CallIcon fill="#6b422f" />
              <span className="py-2 px-3">+91 97870 10000</span>
            </span>
          </p>
        </div>
        <div className="flex w-full flex-col items-center justify-center gap-6">
          <div className="flex w-full items-center justify-center">
            <button
              type="button"
              onClick={() => setShowPopup(true)}
              className="primary-btn py-2 px-2"
            >
              Download Brochure
            </button>
            <Link
              href="https://www.youtube.com/watch?v=hOExZWGLkLU"
              className="primary-btn px-6 py-2 text-center"
              target="_blank"
              rel="noopener noreferrer"
            >
              Walkthrough Video
            </Link>
          </div>
        </div>
      </div>
     {showPopup && (
  <div
    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-5"
    onClick={() => setShowPopup(false)}
  >
    <div
      className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl shadow-2xl"
      style={{ backgroundColor: "#292465" }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Close Button */}
      <button
        type="button"
        onClick={() => setShowPopup(false)}
        aria-label="Close"
        className="
          absolute right-4 top-4 z-30
          flex h-10 w-10 items-center justify-center
          rounded-full
          bg-black/40
          text-2xl font-light text-white
          transition-all duration-200
          hover:bg-white hover:text-[#292465]
          hover:scale-105
        "
      >
        ×
      </button>

      {/* Existing Form - UI untouched */}
      <QueryForm
        showBG={false}
        onSuccess={handleBrochureSuccess}
      />
    </div>
  </div>
)}
    </section>
  );
}
