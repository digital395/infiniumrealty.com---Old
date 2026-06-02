import Image from "next/image";

export default function (){
    return(
        <section className='bg-gray-200 relative features'>
                <h4 className="subheading px-4 pt-14">Salient Features</h4>
                    <div className='container mx-auto px-4 py-14 grid grid-cols-3 lg:grid-cols-8 gap-6 justify-center items-center tabs max-h-[40vh] lg:max-h-max overflow-y-scroll lg:overflow-visible lg:pl-16'>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/altitude/salient-features/well-desing.svg" width={100} height={100} quality={100} />
                             Well-designed 232 units in 4.13 Acres
                        </div>
                        {/* <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/landscape.png" width={100} height={100} quality={100} />
                            5 Design Structure
                        </div> */}
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/altitude/salient-features/specially-crafted.svg" width={100} height={100} quality={100} />
                           Specially crafted 2 Towers
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/altitude/salient-features/executive-tower.svg" width={100} height={100} quality={100} />
                            Executive Tower - Basement + Stilt + 14 floors
                        </div>
                          <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/altitude/salient-features/signature-tower.svg" width={100} height={100} quality={100} />
                           Signature Tower – Basement + Stilt + 13 floors
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/altitude/salient-features/clubhouse.svg" width={100} height={100} quality={100} className="bg-[#e4e0dd] " />
                           Clubhouse with 50+ Luxury Amenities
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/altitude/salient-features/secured-gated.svg" width={100} height={100} quality={100} />
                            Secured Gated Community
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/altitude/salient-features/premium-specifications.svg" width={100} height={100} quality={100} />
                           Premium Specifications
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/altitude/salient-features/100-vaastu-compliant.svg" width={100} height={100} quality={100} className="bg-[#e4e0dd] p-2"/>
                            100% Vaastu Compliant
                        </div>
                      
                        
                    </div>
            </section>
    )
}