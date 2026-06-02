import Image from "next/image";

export default function (){
    return(
        <section className='bg-gray-200 relative features'>
                <h4 className="subheading px-4 pt-14">Salient Features</h4>
                    <div className='container mx-auto px-4 py-14 grid grid-cols-3 lg:grid-cols-11 gap-6 justify-center items-center tabs max-h-[40vh] lg:max-h-max overflow-y-scroll lg:overflow-visible'>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/villas.png" width={100} height={100} quality={100} />
                            Well Designed Villas
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/structure.png" width={100} height={100} quality={100} />
                            G+1 & G+2 Desgin Structure
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/gated.png" width={100} height={100} quality={100} />
                            Secured Gated Community
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/fittings.png" width={100} height={100} quality={100} />
                            High-end Fittings & Flooring
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/open-space.png" width={100} height={100} quality={100} />
                            55% Open Space & Greenery
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/video-phone.png" width={100} height={100} quality={100} />
                            Smart Home Features
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/landscape.png" width={100} height={100} quality={100} />
                            Landscaped <br />Deck
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/vastu.png" width={100} height={100} quality={100} />
                            100% Vaastu Compliant
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/power.png" width={100} height={100} quality={100} />
                            100% Power Backup
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/clubhouse.png" width={100} height={100} quality={100} />
                            Clubhouse & Party Hall
                        </div>
                        <div className='relative tab cursor-pointer text-center text-xs w-[100px]'>
                            <Image alt='Feature Icon' src="/images/projects/central-16/home-theatre.png" width={100} height={100} quality={100} />
                            Private Home Theatre
                        </div>
                    </div>
                    
                
            </section>
    )
}