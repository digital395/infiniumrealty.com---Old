import Image from "next/image";
import Link from "next/link";

export default function ({ shoTopImage = true }) {
  return (
    <section>
      {shoTopImage ? (
        <div className="w-full relative h-[15px] lg:h-[74px] p-0 m-0">
          <Image
            src="/images/building-bg.png"
            alt="Building Background"
            fill
            className="object-contain"
          />
        </div>
      ) : null}

      <div className={`${shoTopImage ? "bg-gray-100" : ""} m-0 w-full`}>
        <div className="container mx-auto flex flex-col py-10 gap-8">
          <div className="flex flex-col gap-6 items-center justify-center lg:col-span-2">
            {shoTopImage ? (
              <div className="sub-heading text-sm uppercase">OUR PROJECTS</div>
            ) : null}
            <h3 className="text-4xl text-center capitalize">
              Discover Our {shoTopImage ? "Latest" : ""} Project
            </h3>
          </div>
                      <div className="w-full px-4 lg:px-20">
            <h4 className="text-3xl font-semibold text-center">
              Upcoming Projects
            </h4>
          </div>
<div className="grid grid-cols-1 md:grid-cols-2 px-4 lg:px-20 gap-6 justify-items-center">
  {/* Harmony Villa */}
  <div className="flex flex-col gap-4 items-center justify-start w-full px-4">
    <div className="relative w-full rounded-md overflow-hidden">
      <Image
        src="/images/projects/harmony/villa-project.webp"
        alt="Harmony Villas"
        width={1200}
        height={800}
        layout="responsive"
        className="rounded-md object-cover"
        priority
      />

      <span className="absolute right-0 bottom-0 px-3 py-1 text-xs sm:text-sm text-white bg-black/50 z-10">
        Coimbatore, Tamil Nadu
      </span>

      <Link
        href="/projects/infinium-harmony"
        className="absolute inset-0 z-0"
      />
    </div>

    <Link
      href="/projects/infinium-harmony"
      className="text-center text-sm sm:text-base font-medium"
    >
      3 BHK and 4 BHK Harmony Villas, Off. Avinashi Road, opp. Reeds World School
    </Link>

    <Link
      href="/projects/infinium-harmony"
      className="text-center text-sm text-gray-600"
    >
      Coimbatore
    </Link>

    <Link
      href="/projects/infinium-harmony"
      className="primary-btn rounded-lg py-2 px-4 text-xs sm:text-sm uppercase"
    >
      Know More
    </Link>
  </div>

  {/* Harmony Apartments */}
  <div className="flex flex-col gap-4 items-center justify-start w-full px-4">
    <div className="relative w-full rounded-md overflow-hidden">
      <Image
        src="/images/projects/harmony/apt-project.webp"
        alt="Harmony Apartments"
        width={1200}
        height={800}
        layout="responsive"
        className="rounded-md object-cover"
        priority
      />

      <span className="absolute right-0 bottom-0 px-3 py-1 text-xs sm:text-sm text-white bg-black/50 z-10">
        Coimbatore, Tamil Nadu
      </span>

      <Link
        href="/projects/infinium-harmony"
        className="absolute inset-0 z-0"
      />
    </div>

    <Link
      href="/projects/infinium-harmony"
      className="text-center text-sm sm:text-base font-medium"
    >
      3 BHK Harmony Apartments, Off. Avinashi Road, opp. Reeds World School
    </Link>

    <Link
      href="/projects/infinium-harmony"
      className="text-center text-sm text-gray-600"
    >
      Coimbatore
    </Link>

    <Link
      href="/projects/infinium-harmony"
      className="primary-btn rounded-lg py-2 px-4 text-xs sm:text-sm uppercase"
    >
      Know More
    </Link>
  </div>
</div>

          <div className="w-full px-4 lg:px-20">
            <h4 className="text-3xl font-semibold text-center">
              Ongoing Projects
            </h4>
          </div>
          <div className="grid md:grid-cols-2 px-4 lg:px-20 gap-6">
            {/* First Project */}
            <div className="flex flex-col gap-4 items-center justify-start w-full max-w-full px-4">
              <div className="relative w-full rounded-md overflow-hidden">
                <Image
                  src="/images/projects/altitude/project-hero.webp"
                  alt="Lotus Meadows Project"
                  width={1200} // Set based on original aspect ratio
                  height={800}
                  layout="responsive"
                  className="rounded-md object-cover"
                  priority
                />
                {/* Overlay label */}
                <span className="absolute right-0 bottom-0 px-3 py-1 text-xs sm:text-sm text-white bg-black/50 z-10">
                  Coimbatore, Tamil Nadu
                </span>
                {/* Link over entire image */}
                <Link
                  href="/projects/infinium-altitude-apartments"
                  className="absolute inset-0 z-0"
                />
              </div>

              <Link
                href="/projects/infinium-altitude-apartments"
                className="text-center text-sm sm:text-base font-medium"
              >
                2,3 & 4 BHK Apartments, Ganapathy
              </Link>

              <Link
                href="/projects/infinium-altitude-apartments"
                className="text-center text-sm text-gray-600"
              >
                Coimbatore
              </Link>

              <Link
                href="/projects/infinium-altitude-apartments"
                className="primary-btn rounded-lg py-2 px-4 text-xs sm:text-sm uppercase"
              >
                Know More
              </Link>
            </div>

            {/* Second Project */}
            <div className="flex flex-col gap-4 items-center justify-start w-full max-w-full px-4">
              <div className="relative w-full rounded-md overflow-hidden">
                <Link href="/projects/infinium-lotus-meadows" className="block">
                  <Image
                    src="/images/new-banner/infinium-logo.jpg"
                    alt="Infinium Zenith Apartments"
                    width={1200} // Adjust according to your image's actual dimensions
                    height={800}
                    layout="responsive"
                    className="rounded-md object-cover object-center"
                    priority
                  />
                  <span className="absolute right-0 bottom-0 px-3 py-1 text-xs sm:text-sm text-white bg-black/50">
                    Coimbatore, Tamil Nadu
                  </span>
                </Link>
              </div>

              <Link
                href="/projects/infinium-lotus-meadows"
                className="text-center text-sm sm:text-base font-medium"
              >
                2 & 3 BHK Apartments, Saravanampatti
              </Link>

              <Link
                href="/projects/infinium-lotus-meadows"
                className="text-center text-sm text-gray-600"
              >
                Coimbatore
              </Link>

              <Link
                href="/projects/infinium-lotus-meadows"
                className="primary-btn rounded-lg py-2 px-4 text-xs sm:text-sm uppercase"
              >
                Know More
              </Link>
            </div>
          </div>

          {/* Second Row */}
          <div className="grid md:grid-cols-2 px-4 lg:px-20 gap-4">
              <div className="flex flex-col gap-4 items-center justify-start w-full max-w-full px-4">
              <div className="relative w-full rounded-md overflow-hidden">
                <Image
                  src="/images/central-16.jpg"
                    alt="Central 16 Project"
                  width={1200} // Set based on original aspect ratio
                  height={800}
                  layout="responsive"
                  className="rounded-md object-cover"
                  priority
                />
                {/* Overlay label */}
                <span className="absolute right-0 bottom-0 px-3 py-1 text-xs sm:text-sm text-white bg-black/50 z-10">
                  Coimbatore, Tamil Nadu
                </span>
                {/* Link over entire image */}
                <Link
                  href="/projects/4bhk-villas-for-sale-coimbatore-central-16"
                  className="absolute inset-0 z-0"
                />
              </div>

              <Link
                href="/projects/4bhk-villas-for-sale-coimbatore-central-16"
                className="text-center text-sm sm:text-base font-medium"
              >
                 4 BHK Villas, Ramanathapuram
              </Link>

              <Link
                href="/projects/4bhk-villas-for-sale-coimbatore-central-16"
                className="text-center text-sm text-gray-600"
              >
                Coimbatore
              </Link>

              <Link
                href="/projects/4bhk-villas-for-sale-coimbatore-central-16"
                className="primary-btn rounded-lg py-2 px-4 text-xs sm:text-sm uppercase"
              >
                Know More
              </Link>
            </div>
             <div className="flex flex-col gap-4 items-center justify-start w-full max-w-full px-4">
              <div className="relative w-full rounded-md overflow-hidden">
                <Image
                   src="/images/new-banner/infinium-logo-villa.jpg"
                    alt="Infinium Villas"
                  width={1200} // Set based on original aspect ratio
                  height={800}
                  layout="responsive"
                  className="rounded-md object-cover"
                  priority
                />
                {/* Overlay label */}
                <span className="absolute right-0 bottom-0 px-3 py-1 text-xs sm:text-sm text-white bg-black/50 z-10">
                  Coimbatore, Tamil Nadu
                </span>
                {/* Link over entire image */}
                <Link
                  href="/projects/infinium-lotus-meadows"
                  className="absolute inset-0 z-0"
                />
              </div>

              <Link
                href="/projects/infinium-lotus-meadows"
                className="text-center text-sm sm:text-base font-medium"
              >
   3 & 4 BHK Villas, Saravanampatti
                       </Link>

              <Link
                href="/projects/infinium-lotus-meadows"
                className="text-center text-sm text-gray-600"
              >
                Coimbatore
              </Link>

              <Link
                href="/projects/infinium-lotus-meadows"
                className="primary-btn rounded-lg py-2 px-4 text-xs sm:text-sm uppercase"
              >
                Know More
              </Link>
            </div>
        
          </div>


<div className="w-full px-4 lg:px-20 mt-8">
  <h4 className="text-3xl font-semibold text-center">
    Completed Projects
  </h4>
</div>
          {/* Third Row */}
          <div className="grid md:grid-cols-2 px-4 lg:px-20 gap-6">
            {/* Project 5 */}
            <div className="flex flex-col gap-4 items-center justify-start w-full px-4">
              <div className="relative w-full rounded-md overflow-hidden">
                <Link href="/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore">
                  <Image
                    src="/images/projects/crimson/infinum-elevation.jpeg"
                    alt="Crimson Crest Project"
                    width={1200}
                    height={800}
                    className="rounded-md object-cover"
                    priority
                  />
                  <span className="absolute right-0 bottom-0 px-3 py-1 text-xs sm:text-sm text-white bg-black/50">
                    Coimbatore, Tamil Nadu
                  </span>
                </Link>
              </div>

              <Link
                href="/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore"
                className="text-center text-sm sm:text-base font-medium"
              >
                  2 & 3 BHK Apartments, Peelamedu
              </Link>

              <Link
                href="/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore"
                className="text-center text-sm text-gray-600"
              >
                Coimbatore
              </Link>

              <Link
                href="/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore"
                className="primary-btn rounded-lg py-2 px-4 text-xs sm:text-sm uppercase"
              >
                Know More
              </Link>
            </div>

            {/* Project 6 */}
            <div className="flex flex-col gap-4 items-center justify-start w-full px-4">
              <div className="relative w-full rounded-md overflow-hidden">
                <Link href="/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore">
                  <Image
                    src="/images/projects/sky-9.jpg"
                    alt="Sky 9 Project"
                    width={1200}
                    height={800}
                    className="rounded-md object-cover"
                    priority
                  />
                  <span className="absolute right-0 bottom-0 px-3 py-1 text-xs sm:text-sm text-white bg-black/50">
                    Coimbatore, Tamil Nadu
                  </span>
                </Link>
              </div>

              <Link
                href="/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore"
                className="text-center text-sm sm:text-base font-medium"
              >
                2 & 3 BHK Apartments, Goldwins
              </Link>

              <Link
                href="/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore"
                className="text-center text-sm text-gray-600"
              >
                Coimbatore
              </Link>

              <Link
                href="/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore"
                className="primary-btn rounded-lg py-2 px-4 text-xs sm:text-sm uppercase"
              >
                Know More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
