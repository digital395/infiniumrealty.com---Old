// pages/infinium.js
import Head from "next/head";
import Image from "next/image";
import { useState } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";

import { Roboto } from "next/font/google";

const inter = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
});

export default function Infinium() {
  return (
    <>
      <Head>
        <title>Awards Page</title>
        <meta name="description" content="Welcome to Infinium project" />
      </Head>

      <main>
        {/* Page Content */}

        <Header />

        {/* HERO SECTION */}
        <section className="relative w-full h-[60vh] md:h-screen flex items-center justify-center text-center overflow-hidden">
          {/* Background Image (auto scales for all devices) */}
          <Image
            src="/images/awards/hero-desktop.png" // your single background image
            alt="Awards Hero Background"
            fill
            priority
            quality={100}
            className="object-cover object-center"
          />

          {/* Text Content */}
          <div className="relative z-10 px-4 md:px-10">
            <h1 className="text-2xl sm:text-4xl md:text-6xl lg:text-5xl font-serif font-semibold text-[#e2b756] leading-snug mb-4">
              Building Beyond the Standard <br /> Earning Every Honor
            </h1>
            <p className="text-sm sm:text-lg md:text-xl text-[#cda44e] max-w-2xl mx-auto leading-relaxed">
              Explore the milestones and prestigious awards that highlight our
              relentless pursuit of innovation in design and timely project
              execution.
            </p>
          </div>
        </section>

        {/* Our Accolades Section */}
        <section className="w-full bg-white py-12 md:py-8 px-6 md:px-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10 max-w-[1200px] mx-auto">
            {/* Left Content */}
            <div className="w-full md:w-1/2 text-[#333]">
              <h2 className="text-[32px] sm:text-[40px] md:text-[56px] font-serif font-semibold text-[#1c1a72] mb-6">
                Our Accolades
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                We don't just measure success by the projects we build, but by
                the quality of life we create for every homeowner. These awards
                are a public validation of our private promise: to deliver
                superior craftsmanship, transparent dealings, and projects
                completed on time, every time. They represent the collective
                pride of the Infinium Developers team.
              </p>
            </div>

            {/* Right Image */}
            <div className="w-full md:w-1/2 flex justify-center">
              <img
                src="/images/awards/accolades.jpg" // ← replace with your actual image
                alt="Our Accolades"
                className="w-full h-auto rounded-lg shadow-lg object-cover"
              />
            </div>
          </div>
        </section>

 {/* Luxury Project of the Year 2025 */}
        <section className="w-full flex justify-center bg-white px-4 sm:px-8 md:px-16 pt-10 md:pt-16">
          <div className="flex flex-col md:flex-row w-full max-w-[1200px] mx-auto rounded-xl overflow-hidden shadow-md">
            {/* LEFT SIDE - Image Frame */}
            <div className="w-full md:w-1/2 bg-white flex justify-center items-center p-4">
              <div className="w-[568px] h-[455px] max-w-full max-h-full flex justify-center items-center">
                <img
                  src="/images/awards/award-c16.jpg"
                  alt="Award Image"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* RIGHT SIDE - Text & Logos */}
            <div className="w-full md:w-1/2 relative flex justify-center items-center bg-[#1b1784] text-white px-6 sm:px-8 md:px-12 py-10 overflow-hidden">
              {/* Decorative background */}
              <img
                src="/images/awards/blue-frame.png"
                alt="Decorative Lines"
                className="absolute bottom-0 right-0 w-full h-auto opacity-30"
              />

              <div className="relative z-10 w-[568px] h-[455px] max-w-full max-h-full flex flex-col items-center justify-center gap-6 text-center">
                {/* SMALLER LOGO 1 */}
                <img
                  src="/images/awards/c16-logo.png"
                  alt="Silicon India Award"
                  className="w-40 h-auto object-contain" /* reduced size */
                />

                {/* Title */}
                <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-semibold leading-snug">
                  Luxury Project of the Year 2025
                </h2>

                {/* SMALLER LOGO 2 */}
                <img
                  src="/images/awards/bussiness-award-icon.png"
                  alt="Crimson Crest"
                  className="w-40 h-auto object-contain mt-2" /* reduced size */
                />
              </div>
            </div>
          </div>
        </section>

 {/* Real Estate Developer of the Year 2025 */}
        <section className="w-full flex justify-center bg-white px-4 sm:px-8 md:px-16 pt-10 md:pt-16">
          <div className="flex flex-col md:flex-row w-full max-w-[1200px] mx-auto rounded-xl overflow-hidden shadow-md">
             {/* Left Side - Text  */}
            <div className="w-full md:w-1/2 relative flex justify-center items-center bg-[#1b1784] text-white px-6 sm:px-8 md:px-12 py-10 overflow-hidden">
              {/* Decorative background */}
              <img
                src="/images/awards/blue-frame.png"
                alt="Decorative Lines"
                className="absolute bottom-0 right-0 w-full h-auto opacity-30"
              />

              <div className="relative z-10 w-[568px] h-[455px] max-w-full max-h-full flex flex-col items-center justify-center gap-6 text-center">
                {/* SMALLER LOGO 1 */}
                <img
                  src="/images/awards/infin-logo.jpg"
                  alt="Silicon India Award"
                  className="w-40 h-auto object-contain" /* reduced size */
                />

                {/* Title */}
                <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-semibold leading-snug">
                  Real Estate Developer of the Year 2025
                </h2>

                {/* SMALLER LOGO 2 */}
                <img
                  src="/images/awards/bussiness-award-icon.png"
                  alt="Crimson Crest"
                  className="w-40 h-auto object-contain mt-2" /* reduced size */
                />
              </div>
            </div>
           
           
           
           
            {/* RIGHT SIDE - Text & Logos */}
            <div className="w-full md:w-1/2 bg-white flex justify-center items-center p-4">
              <div className="w-[568px] h-[455px] max-w-full max-h-full flex justify-center items-center">
                <img
                  src="/images/awards/real-estate.jpg"
                  alt="Award Image"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

          
          </div>
        </section>
        {/* silicon */}
        <section className="w-full flex justify-center bg-white px-4 sm:px-8 md:px-16 pt-10 md:pt-16">
          <div className="flex flex-col md:flex-row w-full max-w-[1200px] mx-auto rounded-xl overflow-hidden shadow-md">
            {/* LEFT SIDE - Image Frame */}
            <div className="w-full md:w-1/2 bg-white flex justify-center items-center p-4">
              <div className="w-[568px] h-[455px] max-w-full max-h-full flex justify-center items-center">
                <img
                  src="/images/awards/infinium-crimson-crest-0001.jpg"
                  alt="Award Image"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* RIGHT SIDE - Text & Logos */}
            <div className="w-full md:w-1/2 relative flex justify-center items-center bg-[#1b1784] text-white px-6 sm:px-8 md:px-12 py-10 overflow-hidden">
              {/* Decorative background */}
              <img
                src="/images/awards/blue-frame.png"
                alt="Decorative Lines"
                className="absolute bottom-0 right-0 w-full h-auto opacity-30"
              />

              <div className="relative z-10 w-[568px] h-[455px] max-w-full max-h-full flex flex-col items-center justify-center gap-6 text-center">
                {/* SMALLER LOGO 1 */}
                <img
                  src="/images/awards/cc-logo.jpg"
                  alt="Silicon India Award"
                  className="w-40 h-auto object-contain" /* reduced size */
                />

                {/* Title */}
                <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-semibold leading-snug">
                  Top 10 Residential Projects in Tamilnadu - 2025
                </h2>

                {/* SMALLER LOGO 2 */}
                <img
                  src="/images/awards/silicon-logo1.jpg"
                  alt="Crimson Crest"
                  className="w-40 h-auto object-contain mt-2" /* reduced size */
                />
              </div>
            </div>
          </div>
        </section>

        {/* Great Place to Work Certification */}
        <section className="w-full flex flex-col md:flex-row items-stretch px-4 sm:px-8 md:px-16 bg-white pt-10 md:pt-16">
          <div className="flex flex-col md:flex-row w-full max-w-[1200px] mx-auto rounded-lg overflow-hidden shadow-md">
           
            {/* Left Side - Text  */}
            <div className="w-full md:w-1/2 relative flex flex-col justify-center bg-[#1b1784] text-white px-6 sm:px-8 md:px-12 py-10 md:py-16 overflow-hidden">
              <img
                src="/images/awards/blue-frame.png"
                alt="Decorative Lines"
                className="absolute bottom-0 right-0 w-full h-full object-cover opacity-30"
              />
              <div className="relative z-10 text-center md:text-left">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-semibold mb-4">
                  Great Place to Work Certification
                </h2>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 leading-relaxed">
                  This Certificate reflects the culture of trust, collaboration,
                  and positivity we’ve built together. It’s a testament to our
                  amazing team and the great workplace we nurture every day.
                  <br />
                </p>
              </div>
            </div>
           
            {/* RIGHT SIDE - Text & Logos */}
            <div className="w-full md:w-1/2 bg-white flex justify-center items-center p-4">
              <img
                src="/images/awards/great.jpg"
                alt="Great Place to Work Certification"
                className="w-full max-w-full h-auto object-contain"
              />
            </div>

           
          </div>
        </section>

        {/* TÜV SÜD Certification – 14001 */}
        <section className="w-full flex flex-col md:flex-row items-stretch px-4 sm:px-8 md:px-16 bg-white pt-10 md:pt-16">
          <div className="flex flex-col md:flex-row w-full max-w-[1200px] mx-auto rounded-lg overflow-hidden shadow-md">
         {/* Left Side - Text  */}
            <div className="w-full md:w-1/2 bg-white flex justify-center items-center p-4">
              <img
                src="/images/awards/14001.jpg"
                alt="TÜV SÜD Certification 9001"
                className="w-full max-w-full h-auto object-contain"
              />
            </div>
         
         
         
            {/* Right Side - Image*/}
            <div className="w-full md:w-1/2 relative flex flex-col justify-center bg-[#1b1784] text-white px-6 sm:px-8 md:px-12 py-10 md:py-16 overflow-hidden">
              <img
                src="/images/awards/blue-frame2.png"
                alt="Decorative Lines"
                className="absolute bottom-0 right-0 w-full h-full object-cover opacity-30"
              />
              <div className="relative z-10 text-center md:text-left">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-semibold mb-4">
                  TUV SUD ISO 14001:2015 – Environmental Management
                </h2>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 leading-relaxed">
                  This standard recognizes our efforts in reducing environmental
                  impact through sustainable practices.
                </p>
              </div>
            </div>

            
          </div>
        </section>

        {/* TÜV SÜD Certification – 9001 */}
        <section className="w-full flex flex-col md:flex-row items-stretch px-4 sm:px-8 md:px-16 bg-white pt-10 md:pt-16">
          <div className="flex flex-col md:flex-row w-full max-w-[1200px] mx-auto rounded-lg overflow-hidden shadow-md">
            {/* Left Side - Text */}
            <div className="w-full md:w-1/2 relative flex flex-col justify-center bg-[#1b1784] text-white px-6 sm:px-8 md:px-12 py-10 md:py-16 overflow-hidden">
              <img
                src="/images/awards/blue-frame2.png"
                alt="Decorative Lines"
                className="absolute bottom-0 right-0 w-full h-full object-cover opacity-30"
              />
              <div className="relative z-10 text-center md:text-left">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-semibold mb-4">
                  ISO 9001:2015 – Quality Management
                </h2>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 leading-relaxed">
                  This German-standard certification ensures our quality
                  management systems meet internationally recognized benchmarks.
                </p>
              </div>
            </div>

            {/* Right Side - Image */}
            <div className="w-full md:w-1/2 bg-white flex justify-center items-center p-4">
              <img
                src="/images/awards/9001.jpg"
                alt="TÜV SÜD Certification 9001"
                className="w-full max-w-full h-auto object-contain"
              />
            </div>
          </div>
        </section>

        {/* TÜV SÜD Certification – 45001 */}
        <section className="w-full flex flex-col md:flex-row items-stretch px-4 sm:px-8 md:px-16 bg-white pt-10 md:pt-16 pb-10 md:pb-16">
          <div className="flex flex-col md:flex-row w-full max-w-[1200px] mx-auto rounded-lg overflow-hidden shadow-md">
           
            {/* Left Side - Text  */}
            <div className="w-full md:w-1/2 bg-white flex justify-center items-center p-4">
              <img
                src="/images/awards/45001.jpg"
                alt="TÜV SÜD Certification 45001"
                className="w-full max-w-full h-auto object-contain"
              />
            </div>
           
           
           
            {/* Right Side - Image */}
            <div className="w-full md:w-1/2 relative flex flex-col justify-center bg-[#1b1784] text-white px-6 sm:px-8 md:px-12 py-10 md:py-16 overflow-hidden">
              <img
                src="/images/awards/blue-frame2.png"
                alt="Decorative Lines"
                className="absolute bottom-0 right-0 w-full h-full object-cover opacity-30"
              />
              <div className="relative z-10 text-center md:text-left">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-semibold mb-4">
                  ISO 45001:2018 – Occupational Health & Safety
                </h2>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 leading-relaxed">
                  This certification confirms that our occupational health and
                  safety systems follow globally recognized guidelines.
                </p>
              </div>
            </div>

           
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
