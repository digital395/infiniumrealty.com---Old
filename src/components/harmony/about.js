import Image from "next/image";

export default function Section() {
  return (
    <section className="bg-[#e4e0dc] relative text-[1rem] leading-[1.45rem]">
      <div className="container mx-auto w-full py-14 px-4 flex flex-col lg:flex-row gap-8 items-center">
        {/* Text Column */}
        <div className="flex-1 flex flex-col">
          <h2 className="gray-gradient-color text-xl lg:text-4xl">
           A Symphony of Space, Comfort & Community

          </h2>

          <p className="text-[#4a4a4a] mt-6">
           Infinium Harmony brings together the best of apartment and villa living in one thoughtfully planned residential community. Spread across 3.22 acres at Off Avinashi Road, Coimbatore, this exclusive development features 55 spacious apartments and 35 thoughtfully designed villas, offering a choice of homes for different lifestyles.

          </p>

          <p className="text-[#4a4a4a] mt-4">
            Designed to bring a sense of balance to everyday living, Harmony combines well-planned residences, community spaces and convenient connectivity. With 2 & 3 BHK apartments and 3 & 4 BHK villas, it offers the freedom to find a home that feels perfectly in tune with your way of life.

          </p>

          <div className="bg-white p-2 rounded-md shadow-md">
            <p className="text-[#4a4a4a] mt-2 font-semibold">
              Top Reasons to Buy:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-2 text-[#4a4a4a]">
              <li>
                <strong>A Choice of Homes:</strong>
                2 & 3 BHK apartments and 3 & 4 BHK villas, thoughtfully planned for different lifestyle needs.
              </li>
              <li>
                <strong>Well-Connected Location:</strong> Off Avinashi Road, with convenient access to Coimbatore International Airport, Kalapatti IT corridor and key city destinations.
              </li>
              <li>
                <strong>A Thoughtfully Planned Community: </strong>{" "}
                90 residences across 3.22 acres, bringing apartments and villas together in one integrated development.
              </li>
              <li>
                <strong>Spacious Living: </strong> Apartment sizes from 1,084 sq.ft. onwards and villa sizes from 2,420 sq.ft. onwards.

              </li>
              <li>
                <strong>Everyday Convenience:</strong>  Close to reputed schools, colleges, multi-speciality hospitals and major IT destinations.

              </li>
              <li>
                <strong>Gated Community:</strong>  A secured residential environment with 24/7 CCTV surveillance and dedicated visitor parking.

              </li>
            </ul>
          </div>
        </div>

        {/* Image Column */}
        <div className="flex-1 w-full h-[500px] lg:h-[520px] relative">
          <Image
            src="/images/projects/harmony/about.webp"
            alt="Aerial View"
            width={800}
            height={520}
            quality={70}
            placeholder="blur"
            blurDataURL="/images/projects/lotus-meadows/Elevation/1aerial-day-thumb.jpg"
            priority
            className="w-full h-full object-cover rounded-md"
          />
        </div>
      </div>
    </section>
  );
}
