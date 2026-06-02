import Image from "next/image";
import { useEffect, useState } from "react";


export default function({loading, percentage}){
    return(
        <section className={`w-screen fixed top-0 left-0 h-screen z-50 bg-black/95 flex flex-col gap-12 text-white items-center justify-center transition-all duration-500 ${loading?'block':'hidden'}`}>
            <div className="flex items-center justify-center h-[85px]">
                <div className="overflow-hidden relative">
                    <Image src={"/images/infinium-sign.png"} width={500} height={500} className="h-[80px] w-[80px]" alt="Loader" />
                    <div style={{bottom:`${percentage}px`}} className="absolute w-[100px] h-[100px] rounded-full bg-transparent transition-all duration-1000 border-black border-[100px] box-content left-1/2 -translate-x-1/2"></div>
                </div>
            </div>
            <p className="text-base">Loading <span className="animate-pulse">...</span></p>
        </section>
    )
}