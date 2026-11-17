import Image from "next/image";

export default function Section() {
  return (
    <section className="bg-[#e4e0dc] relative text-[1rem] leading-[1.45rem]">
      <div className="container mx-auto w-full py-14 px-4 flex flex-col lg:flex-row gap-8 items-center">
        {/* Text Column */}
        <div className="flex-1 flex flex-col">
          <h2 className="gray-gradient-color text-xl lg:text-4xl">
            A Symphony of Space, Comfort &amp; Community
          </h2>

          <p className="text-[#4a4a4a] mt-6">
            Infinium Harmony Apartments brings 55 spacious 3 &amp; 4 BHK
            apartments to a thoughtfully planned, gated community at Off Avinashi
            Road, Coimbatore. Spread across 3.22 acres, the development is
            planned as Stilt + 5 Floors, with private open terraces and
            well-organised layouts.
          </p>

          <p className="text-[#4a4a4a] mt-4">
            Designed to bring a sense of balance to everyday living, Harmony
            combines well-planned residences, community spaces and convenient
            connectivity, so your home feels in tune with your way of life.
          </p>

          <div className="bg-white p-2 rounded-md shadow-md">
            <p className="text-[#4a4a4a] mt-2 font-semibold">
              Top Reasons to Buy
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-2 text-[#4a4a4a]">
              <li>
                <strong>Right-Sized Homes:</strong> 3
                BHK (1,481 sq.ft.) apartments planned for different family
                needs.
              </li>
              <li>
                <strong>Spacious Living:</strong> Apartment sizes from 1,084
                sq.ft. onwards.
              </li>
              <li>
                <strong>Well-Connected Location:</strong> Off Avinashi Road,
                with convenient access to Coimbatore International Airport, the
                Kalapatti IT corridor and key city destinations.
              </li>
              <li>
                <strong>A Thoughtfully Planned Community:</strong> 3.22-acre
                development with 50 lifestyle amenities and dedicated open
                space.
              </li>
              <li>
                <strong>Everyday Convenience:</strong> Close to reputed
                schools, colleges, multi-speciality hospitals and major IT
                destinations.
              </li>
              <li>
                <strong>Gated Community:</strong> A secured residential
                environment with 24/7 CCTV surveillance and dedicated visitor
                parking.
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
