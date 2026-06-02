import Image from "next/image";

export default function (){
    return(
        <section className='bg-gray-200 relative features'>
                <h4 className="subheading px-4 pt-14">Salient Features</h4>
                    <div className='w-full container mx-auto px-4 py-12 grid grid-cols-2 lg:grid-cols-9 gap-4 justify-center items-start tabs max-h-[50vh] lg:max-h-max overflow-y-scroll lg:overflow-visible lg:pl-16'>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px] flex flex-col gap-2 mx-auto'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/villas.png" width={100} height={100} quality={100} />
                            <p>Well designed 216 Apts in 2.16 acres</p>
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px] flex flex-col mx-auto'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/landscape.png" width={100} height={100} quality={100} />
                            <span>Basement+Stilt+9 Floor Design Structure</span>
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px] flex flex-col gap-2 mx-auto'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/structure.png" width={100} height={100} quality={100} />
                            Spacious 2 & 3 BHK Apartments
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px] mx-auto'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/open-space.png" width={100} height={100} quality={100} />
                            70% Open Space & Greenery
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px] mx-auto'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/clubhouse-with-amenites.png" width={100} height={100} quality={100} className="bg-[#e4e0dd] " />
                            Clubhouse with 35 Lifestyle Amenities
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px] mx-auto'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/fittings.png" width={100} height={100} quality={100} />
                            High end Fittings & Specifications
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px] mx-auto'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/power.png" width={100} height={100} quality={100} />
                            Power Backup for all Homes
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px] mx-auto'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/secured-gated.png" width={100} height={100} quality={100} className="bg-[#e4e0dd] p-2"/>
                            Secured Gated Community
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px] mx-auto'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/vastu.png" width={100} height={100} quality={100} />
                            100% Vaastu Compliant
                        </div>
                        
                    </div>
            </section>
    )
}