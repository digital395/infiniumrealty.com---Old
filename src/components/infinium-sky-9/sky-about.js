import Image from "next/image";

export default function () {
  return (
    <section className="bg-[#e4e0dc] relative">
        <div className="container mx-auto w-full py-14 px-4 grid lg:grid-cols-4 gap-8">
          <div className="flex flex-col lg:col-span-2">
            <h2 className="gray-gradient-color text-xl lg:text-4xl">
            Celebrate Life's Moments in the Clouds
            </h2>
            <p className="text-md lg:text-lg text-[#4a4a4a] mt-6">
            Infinium Sky9 is a high-rise apartment complex on Veeriyampalayam Road, Goldwins, just 2 minutes away from Avinashi Road. The lavish project offers aesthetically designed 2 & 3 BHK apartments in 'Basement + Stilt + 9 floors' structure ranging from 827 sq.ft. to 1375 sq.ft.
            </p>
            <p className="text-md lg:text-lg text-[#4a4a4a] mt-4">
            Efficiently planned with no anti-spaces and state-of-the-art 35 lifestyle amenities like swimming pool, gym, play area, yoga room, aerobics room, an exclusive clubhouse and much more, Infinium Sky9 brings to you an impeccable lifestyle that’s desired by many but matched by none. 
            </p>
          </div>
          <div className="relative lg:col-span-2">
            <Image
              src="/images/projects/sky-9/Elevation/Aerial-View-Night.jpg"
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
