
import Image from "next/image";
import Link from "next/link";
import CallIcon from "../icons/call-icon";
import Location from "../icons/location";
import Clubhouse from "../icons/clubhouse";
import Bedroom from "../icons/bedroom";
import Amenities from "../icons/amenities";
import Apartment from "../icons/apartment";

export default function () {
  return (
    <section className="bg-[#e4e0dc] relative mb-[5px] py-4">
      {/* Breadcrumb */}
      <div className="container mx-auto flex gap-4 px-4 py-4 items-start justify-start">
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

      {/* Desktop Hero */}
      <div className="container mx-auto w-full lg:flex flex-col lg:flex-row px-4 py-4 items-center lg:items-start justify-center gap-4 hidden">
        <div className="flex flex-col gap-4 w-full lg:w-[40%] lg:gap-7 items-center">
          <div></div>

          <Image
            src="/images/projects/sky-9/sky-9-logo.png"
            width={843}
            height={827}
            alt="Sky 9 Logo"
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

          {/* SOLD OUT Badge */}
          <div className="flex flex-col items-center text-xl w-full">
            <span className="inline-flex items-center gap-2 rounded-lg bg-red-600 text-white px-8 py-3 text-2xl md:text-3xl font-extrabold tracking-widest shadow-lg">
              <span>✓</span>
              SOLD OUT
            </span>

            <p className="text-sm text-gray-600 text-center mt-2">
              Thank you for your overwhelming response!
            </p>
          </div>

          {/* Contact Number */}
          <a
            href="tel:+919787010000"
            className="py-2 px-4 border border-gray-500 rounded-2xl self-center font-semibold hover:bg-white/50 transition-colors"
          >
            <span className="flex gap-2 items-center text-2xl">
              <CallIcon fill="#6b422f" />
              <span className="py-1 px-2">+91 97870 10000</span>
            </span>
          </a>
        </div>

        {/* Desktop Project Image and Links */}
        <div className="flex flex-col items-center gap-6 w-full lg:w-[60%]">
          <span className="text-sm">
            Rera ID: TN/11/Building/0515/2024
          </span>

          <div className="relative w-full">
            <Image
              src="/images/projects/sky-9/Elevation/Street-View.jpg"
              width={1200}
              height={800}
              alt="Infinium Sky 9 Building View"
              className="object-cover object-center max-h-[600px] w-full"
            />

            <div className="absolute right-0 bottom-0 px-2 py-1 bg-black/60 text-white">
              Model Apartment Available
            </div>
          </div>

          <div className="flex flex-col lg:flex-row flex-wrap gap-4 items-center justify-center">
            <Link
              href="/SKY-9-E-BROCHURE.pdf"
              className="primary-btn py-2 px-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Brochure
            </Link>

            <Link
              href="https://www.youtube.com/watch?v=wYwBb8rxVRA"
              className="primary-btn py-2 px-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              Walkthrough Video
            </Link>

            <Link
              href="https://www.youtube.com/watch?v=I_KSJn4h_yg"
              className="primary-btn py-2 px-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              Top Reasons Video
            </Link>

            <Link
              href="https://www.youtube.com/watch?v=VI0f2fNY2Ug"
              className="primary-btn py-2 px-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              Model House Video
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Hero */}
      <div className="container mx-auto w-full lg:hidden flex flex-col px-4 py-4 items-center justify-center gap-4">
        <div className="flex flex-col gap-4 w-full items-center">
          <div></div>

          <Image
            src="/images/projects/sky-9/sky-9-logo.png"
            width={843}
            height={827}
            alt="Sky 9 Logo"
            className="w-2/3 md:w-1/2"
            quality={100}
          />

          <p className="text-2xl text-center">
            Sky-High Celebrations, Lifetime Memories
          </p>

          <span className="text-sm">
            Rera ID: TN/11/Building/0515/2024
          </span>

          <div className="relative w-full">
            <Image
              src="/images/projects/sky-9/Elevation/Street-View.jpg"
              width={1200}
              height={800}
              alt="Infinium Sky 9 Building View"
              className="object-cover object-center max-h-[600px] w-full"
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

            <p className="w-full py-4 border-b border-gray-400 font-normal">
              <span className="flex gap-2 items-start text-xl">
                <Apartment fill="#6b422f" />
                <span className="py-2 px-2">
                  216 Units – 2.16 Acres
                </span>
              </span>
            </p>

            <p className="w-full py-4 border-b border-gray-400 font-normal">
              <span className="flex gap-2 items-start text-xl">
                <Amenities fill="#6b422f" />
                <span className="py-2 px-2">
                  35 Lifestyle Amenities
                </span>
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

            {/* Mobile SOLD OUT Badge */}
            <div className="w-full py-4 flex flex-col items-center gap-2 border-b border-gray-400">
              <span className="inline-flex items-center gap-2 rounded-lg bg-red-600 text-white px-6 py-3 text-xl font-extrabold tracking-widest shadow-lg">
                <span>✓</span>
                SOLD OUT
              </span>

              <p className="text-sm text-gray-600 text-center">
                Thank you for your overwhelming response!
              </p>
            </div>
          </div>

          {/* Contact Number */}
          <a
            href="tel:+919787010000"
            className="py-2 px-4 border border-gray-500 rounded-2xl self-center font-semibold hover:bg-white/50 transition-colors"
          >
            <span className="flex gap-2 items-center text-2xl">
              <CallIcon fill="#6b422f" />
              <span className="py-2 px-3">+91 97870 10000</span>
            </span>
          </a>
        </div>

        {/* Mobile Project Links */}
        <div className="flex flex-col items-center gap-6 w-full">
          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-2 items-center justify-center">
            <Link
              href="/SKY-9-E-BROCHURE.pdf"
              className="primary-btn py-2 px-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Brochure
            </Link>

            <Link
              href="https://www.youtube.com/watch?v=wYwBb8rxVRA"
              className="primary-btn py-2 px-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              Walkthrough Video
            </Link>

            <Link
              href="https://www.youtube.com/watch?v=I_KSJn4h_yg"
              className="primary-btn py-2 px-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              Top Reasons Video
            </Link>

            <Link
              href="https://www.youtube.com/watch?v=VI0f2fNY2Ug"
              className="primary-btn py-2 px-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              Model House Video
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
