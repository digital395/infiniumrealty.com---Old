import Image from "next/image";

export default function Section() {
  return (
    <section className="bg-[#e4e0dc] relative text-[1rem] leading-[1.45rem]">
      <div className="container mx-auto w-full py-14 px-4 flex flex-col lg:flex-row gap-8 items-start">
        {/* Text Column */}
        <div className="flex-1 flex flex-col">
          <h2 className="gray-gradient-color text-xl lg:text-4xl">
            A Blossom of BEAUTY & COMFORT
          </h2>

          <p className="text-[#4a4a4a] mt-6">
            Infinium Lotus Meadows is more than just a home—it’s an elevated
            living experience. Located near the vibrant CHIL IT Park, this
            premium community features 39 Premium Villas and 65 Spacious
            Apartments, each thoughtfully designed to celebrate the art of
            refined living.
          </p>

          <p className="text-[#4a4a4a] mt-4">
            Centered around a spacious, the development offers a calm and serene
            retreat from the city’s bustle, yet remains closely connected to the
            heart of Coimbatore. With expansive floor plans and elegant
            amenities, Lotus Meadows is where comfort meets sophistication,
            inviting you to embrace life at its finest.
          </p>

          <div className="bg-white p-2 rounded-md shadow-md">
            <p className="text-[#4a4a4a] mt-2 font-semibold">
              Top Reasons to Buy:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-2 text-[#4a4a4a]">
              <li>
                <strong>Well-connected Location:</strong> Located near CHIL IT
                Park, KGiSL, KCT Tech Park &amp; reputed Educational
                Institutions
              </li>
              <li>
                <strong>50+ Lifestyle Amenities:</strong> Business Centre, Gym,
                Pickleball Court, Badminton Court, Cricket Turf &amp; Thematic
                Garden
              </li>
              <li>
                <strong>Spacious &amp; Thoughtful Design:</strong>{" "}
                Vaastu-friendly homes with 60% open space
              </li>
              <li>
                <strong>Refined Specifications:</strong> 6x4 Vitrified Tiles,
                Premium branded Electrical & Sanitary fittings.
              </li>
              <li>
                <strong>Unmatched Privacy:</strong>  Spacious apartments with minimum wall sharing
              </li>
            </ul>
          </div>
        </div>

        {/* Image Column */}
        <div className="flex-1 w-full h-[500px] lg:h-[520px] relative">
          <Image
            src="/images/projects/lotus-meadows/Elevation/1aerial-day.jpg"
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
