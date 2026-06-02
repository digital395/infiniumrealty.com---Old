import Image from "next/image";

export default function AltitudeAbout() {
  return (
    <section className="bg-[#e4e0dc] py-16">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-[#1f1f1f] leading-snug">
            Live Above the Ordinary
          </h2>

          <p className="text-base md:text-lg text-[#4a4a4a] mt-6 leading-relaxed">
            Infinium Altitude is designed for those who aspire to live
            higher—both literally and in lifestyle. Located in the fast-growing
            Ganapathy–Sathy Road corridor, this premium residential project
            blends modern architecture, smart planning, and everyday comfort to
            create homes you’ll be proud to own.
          </p>

          <p className="text-base md:text-lg text-[#4a4a4a] mt-4 leading-relaxed">
            Spread across 4.13 acres, the thoughtfully planned community
            features 232 premium apartments crafted with a focus on practical
            luxury and long-term value. With 78 homes in the Signature Tower and
            154 Exclusive residences in the Executive Tower, Infinium Altitude
            offers a perfect balance of elegance, functionality, and privacy for
            elevated urban living.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md lg:max-w-lg">
            <Image
              src="/images/projects/altitude/gallery/Cam-01_Rk_Mills.jpg"
              alt="Aerial View"
              width={600}
              height={500}
              className="rounded-2xl shadow-xl object-cover w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
