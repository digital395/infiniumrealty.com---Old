import Image from "next/image";

export default function () {
  return (
    <section className="bg-gray-200 relative features">
      <h4 className="subheading px-4 pt-14">Salient Features</h4>
      <div className="w-full container mx-auto px-4 py-12 grid grid-cols-2 lg:grid-cols-8 gap-4 justify-center items-center tabs max-h-[50vh] lg:max-h-max overflow-y-scroll lg:overflow-visible lg:px-24">
        <div className="relative tab cursor-pointer text-center text-xs w-[120px] flex flex-col gap-2 mx-auto">
          <Image
            alt="Feature Icon"
            src="/images/projects/harmony/features/1.svg"
            width={100}
            height={100}
            quality={100}
          />
          <p> 90 Exclusive Residences Across 3.22 Acres</p>
        </div>
        <div className="relative tab cursor-pointer text-center text-xs w-[100px] flex flex-col mx-auto">
          <Image
            alt="Feature Icon"
            src="/images/projects/harmony/features/2.svg"
            width={100}
            height={100}
            quality={100}
          />
          <span>55 Spacious Apartments 3 BHK Homes</span>
        </div>
        <div className="relative tab cursor-pointer text-center text-xs w-[100px] flex flex-col gap-2 mx-auto">
          <Image
            alt="Feature Icon"
            src="/images/projects/harmony/features/3.svg"
            width={100}
            height={100}
            quality={100}
          />
          35 Premium Villas 3 & 4 BHK Homes
        </div>
        <div className="relative tab cursor-pointer text-center text-xs w-[100px] mx-auto">
          <Image
            alt="Feature Icon"
            src="/images/projects/harmony/features/4.svg"
            width={100}
            height={100}
            quality={100}
          />
          Thoughtfully Designed Apartments From 1,084 sq.ft. Onwards
        </div>
        <div className="relative tab cursor-pointer text-center text-xs w-[100px] mx-auto">
          <Image
            alt="Feature Icon"
            src="/images/projects/harmony/features/5.svg"
            width={100}
            height={100}
            quality={100}
            className="bg-[#e4e0dd] "
          />
          Spacious Villa Residences From 2,420 sq.ft. Onwards
        </div>
        <div className="relative tab cursor-pointer text-center text-xs w-[100px] mx-auto">
          <Image
            alt="Feature Icon"
            src="/images/projects/harmony/features/6.svg"
            width={100}
            height={100}
            quality={100}
          />
          Well-Planned Structures Stilt <br/>+ 5 Floors | Ground + 1 + Terrace
        </div>
        {/* <div className='relative tab cursor-pointer text-center text-xs w-[100px] mx-auto'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/power.png" width={100} height={100} quality={100} />
                            Power Backup for all Homes
                        </div> */}
        <div className="relative tab cursor-pointer text-center text-xs w-[100px] mx-auto">
          <Image
            alt="Feature Icon"
            src="/images/projects/harmony/features/9.svg"
            width={100}
            height={100}
            quality={100}
            className="bg-[#e4e0dd] p-2"
          />
          Secured Gated Community 24/7 CCTV Surveillance
        </div>
        <div className="relative tab cursor-pointer text-center text-xs w-[100px] mx-auto">
          <Image
            alt="Feature Icon"
            src="/images/projects/harmony/features/8.svg"
            width={100}
            height={100}
            quality={100}
          />
          Dedicated Open Space 1,345.12 sq.m. OSR
        </div>
      </div>
    </section>
  );
}
