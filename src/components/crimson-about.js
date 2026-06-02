import Image from "next/image";

export default function () {
  return (
    <section className="bg-[#e4e0dc] relative">
        <div className="container mx-auto w-full py-14 px-4 grid lg:grid-cols-4 gap-8">
          <div className="flex flex-col lg:col-span-2">
            <h2 className="gray-gradient-color text-xl lg:text-4xl">
            Discover a Home of Higher <br className="hidden lg:block" />
              Standards
            </h2>
            <p className="text-md lg:text-lg text-[#4a4a4a] mt-4">
            Infinium Crimson Crest elevates urban living with its prime location, just 2 minutes from Tidel Park in a peaceful, established neighborhood, with key destinations within a 5 km radius. Crimson Crest features meticulously designed 2 & 3 BHK apartments in a Basement+Ground+5 floor structure, offering spacious living areas from 1225 Sq. ft to 1520 sq. ft.
            </p>
            <p className="text-md lg:text-lg text-[#4a4a4a] mt-4">
            Designed for a holistic lifestyle, this project offers 40+ lifestyle amenities for serene, elevated living. Experience the perfect blend of comfort, convenience, and luxury, where every detail reflects aspirational living.
            </p>
          </div>
          <div className="relative lg:col-span-2">
            <Image
              src="/images/projects/crimson/Aerial-Night-View.jpg"
              alt="Aerial View"
              height={800}
              width={800}
              className="w-full object-contain"
            />
          </div>
        </div>
    </section>
  );
}
