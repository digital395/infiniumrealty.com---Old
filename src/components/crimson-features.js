import Image from "next/image";

export default function (){
    return(
        <section className='bg-gray-200 relative features'>
                <h4 className="subheading px-4 pt-14">Salient Features</h4>
                    <div className='container mx-auto px-4 py-14 grid grid-cols-3 lg:grid-cols-8 gap-6 justify-center items-center tabs max-h-[40vh] lg:max-h-max overflow-y-scroll lg:overflow-visible lg:pl-16'>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/villas.png" width={100} height={100} quality={100} />
                            Well designed 130 Apts in 1.50 acres
                        </div>
                        {/* <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/landscape.png" width={100} height={100} quality={100} />
                            5 Design Structure
                        </div> */}
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/open-space.png" width={100} height={100} quality={100} />
                            50% Open Space & Greenery
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/structure.png" width={100} height={100} quality={100} />
                            Spacious 2 & 3 BHK Apartments
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/clubhouse-with-amenites.png" width={100} height={100} quality={100} className="bg-[#e4e0dd] " />
                            Clubhouse with Amenities
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/fittings.png" width={100} height={100} quality={100} />
                            High end Fittings & Specifications
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/power.png" width={100} height={100} quality={100} />
                            Power Backup for all Homes
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/vehicle-free-podium.png" width={100} height={100} quality={100} className="bg-[#e4e0dd] p-2"/>
                            Vehicle free Podium
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/vastu.png" width={100} height={100} quality={100} />
                            100% Vaastu Compliant
                        </div>
                        
                    </div>
            </section>
    )
}