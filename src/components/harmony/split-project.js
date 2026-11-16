import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import Footer from "@/components/footer";
import Header from "@/components/header";
import EnquireNow from "@/components/enquire-now";
import QueryForm from "@/components/query-form";
import Amenities from "./amenities";
import GallerySection from "./gallery";
import Location from "./location";

export default function SplitProject({ project }) {
  return (
    <main className="min-h-screen w-full relative bg-[#e4e0dc]">
      <Head><title>{project.name} | Infinium Realty</title><meta name="description" content={`${project.name} at ${project.location}. ${project.priceLabel} ${project.price}`} /></Head>
      <Header isSticky={0} />

      <section className="bg-[#e4e0dc] relative mb-[5px] py-4">
        <div className="container mx-auto flex gap-4 px-4 py-4 items-start justify-start"><Link className="underline" href="/">Home</Link><span>›</span><Link className="underline" href="/projects">Projects</Link><span>›</span><span className="text-gray-500">{project.crumb}</span></div>

        {/* Same Harmony hero grid: content left / image right on desktop. */}
        <div className="hidden container mx-auto w-full lg:flex flex-col lg:flex-row px-4 py-2 items-center lg:items-start justify-center gap-4">
          <div className="flex flex-col gap-4 w-full lg:w-[40%] lg:gap-7 items-center">
            <Image src={project.logo} width={943} height={927} alt={project.logoAlt} className="w-2/3 md:w-2/3" quality={100} priority />
            <p className="text-2xl capitalize text-center">{project.headline}</p>
            <p className="py-2 px-4 border border-gray-500 rounded-xl self-center font-semibold text-xl">{project.location}</p>
            <div className="flex flex-col gap-3 opacity-70 justify-center text-[16px] text-black">{project.highlights.map((item) => <span key={item} className="rounded-2xl border border-gray-500 px-3 py-2 text-center">{item}</span>)}</div>
            <p className="text-[16px] text-center rounded-2xl border border-gray-500 px-3 py-2 text-black opacity-70">{project.priceLabel} <span className="font-bold">{project.price}</span></p>
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-center"><a href="/harmony-e-brochure.pdf" className="primary-btn py-2 px-4" target="_blank">Download Brochure</a><a href="https://www.youtube.com/watch?v=hOExZWGLkLU" className="primary-btn py-2 px-4" target="_blank" rel="noopener noreferrer">Walkthrough Video</a></div>
          </div>
          <div className="flex flex-col items-center gap-6 w-full lg:w-[60%] py-5"><div className="relative"><Image src={project.hero} alt={`${project.name} hero`} width={1200} height={600} className="object-cover object-center w-full max-h-[600px]" priority quality={75} /></div></div>
        </div>

        {/* Same Harmony mobile order: logo, title, image, then details. */}
        <div className="lg:hidden container mx-auto w-full flex flex-col px-4 py-4 items-center gap-4">
          <Image src={project.logo} width={843} height={827} alt={project.logoAlt} className="w-2/3 md:w-1/2" quality={100} priority />
          <p className="text-2xl text-center">{project.headline}</p>
          <div className="relative"><Image src={project.hero} alt={`${project.name} hero`} width={1200} height={600} className="object-cover object-center max-h-[600px] w-full" priority /></div>
          <div className="w-full flex flex-col items-start"><p className="w-full py-4 border-b border-gray-400 font-semibold text-xl">{project.location}</p>{project.highlights.map((item) => <p key={item} className="w-full py-4 border-b border-gray-400">{item}</p>)}<p className="w-full py-4 border-b border-gray-400">{project.priceLabel} <strong>{project.price}</strong></p></div>
          <div className="flex w-full items-center justify-center gap-3"><a href="/harmony-e-brochure.pdf" className="primary-btn py-2 px-3" target="_blank">Download Brochure</a><a href="https://www.youtube.com/watch?v=hOExZWGLkLU" className="primary-btn px-4 py-2 text-center" target="_blank" rel="noopener noreferrer">Walkthrough Video</a></div>
        </div>
      </section>

      <section id="project-nav" className="w-full overflow-x-auto px-4 bg-white py-4"><div className="container mx-auto"><ul className="flex gap-4 justify-start lg:justify-center items-center flex-nowrap"><li className="px-4 py-1 border border-gray-200 rounded-md primary-btn"><a href="#amenities">Amenities</a></li><li className="px-4 py-1 border border-gray-200 rounded-md primary-btn whitespace-nowrap"><a href="#floor-plans">Floor Plans</a></li><li className="px-4 py-1 border border-gray-200 rounded-md primary-btn"><a href="#gallery">Gallery</a></li><li className="px-4 py-1 border border-gray-200 rounded-md primary-btn"><a href="#configuration">Configuration</a></li><li className="px-4 py-1 border border-gray-200 rounded-md primary-btn"><a href="#location">Location</a></li></ul></div></section>

      <section id="overview" className="bg-white relative text-[1rem] leading-[1.45rem]"><div className="container mx-auto w-full py-14 px-4 flex flex-col lg:flex-row gap-8 items-center"><div className="flex-1 flex flex-col"><h2 className="gray-gradient-color text-xl lg:text-4xl">{project.overviewTitle}</h2><p className="text-[#4a4a4a] mt-6">{project.overview}</p><div className="bg-[#e4e0dc] p-4 rounded-md shadow-md mt-6"><p className="font-semibold">Highlights</p><ul className="list-disc pl-5 mt-3 space-y-2">{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></div></div><div className="flex-1 w-full h-[500px] lg:h-[520px] relative"><Image src={project.overviewImage} alt={`${project.name} overview`} fill className="w-full h-full object-cover rounded-md" /></div></div></section>

      <section className="bg-gray-200 py-14"><div className="container mx-auto grid gap-8 px-4 lg:grid-cols-2 lg:items-center"><Image src={project.featureImage} alt={`${project.name} feature`} width={1000} height={720} className="w-full rounded-md object-cover" /><div><h2 className="subheading">{project.kind === "villa" ? "Villa Details" : "Apartment Details"}</h2><p className="mt-5 leading-7 text-gray-700">{project.overview}</p><p className="mt-5 text-xl font-semibold text-[#6b422f]">{project.priceLabel} {project.price}</p><a href="#enquire" className="primary-btn inline-block mt-6 px-5 py-2">Enquire Now</a></div></div></section>

      <Amenities />
      <section id="floor-plans" className="container mx-auto px-4 py-14"><h4 className="subheading text-center">{project.kind === "villa" ? "Villa" : "Apartment"} Floor Plans</h4><div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{project.floorPlans.map((plan, index) => <div key={plan} className="relative h-[350px] rounded-xl bg-white shadow-sm"><Image src={plan} alt={`${project.name} floor plan ${index + 1}`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-contain p-3 rounded-xl" /></div>)}</div></section>
      <GallerySection />
      <section id="configuration" className="price-section bg-gray-100 container mx-auto px-4 py-12"><div className="flex flex-col justify-center items-center gap-6"><h4 className="subheading text-center">Configuration</h4><div className="w-full lg:w-2/3 overflow-hidden rounded-lg border border-gray-300"><table className="w-full table-auto"><thead><tr className="bg-white"><th className="p-3 border border-gray-300">BHK</th><th className="p-3 border border-gray-300">Unit Type</th><th className="p-3 border border-gray-300">Super Built-up Area</th><th className="p-3 border border-gray-300">Price</th></tr></thead><tbody>{project.configurations.map((item, index) => <tr key={`${item.bhk}-${item.type}-${index}`} className="text-center"><td className="p-3 border border-gray-300">{item.bhk}</td><td className="p-3 border border-gray-300">{item.type}</td><td className="p-3 border border-gray-300">{item.area}</td><td className="p-3 border border-gray-300">{item.price}</td></tr>)}</tbody></table></div></div></section>
      <section id="spec-table" className="container mx-auto lg:w-2/3 grid gap-6 px-4 py-14"><h4 className="subheading text-center">{project.kind === "villa" ? "Villa" : "Apartment"} Specifications</h4>{project.specifications.map((spec) => <div key={spec.title} className="tb-heading w-full grid grid-cols-2 gap-px justify-center"><div className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm">{spec.title}</div>{spec.items.map((item) => <Fragment key={item[0]}><div>{item[0]}</div><div>{item[1]}</div></Fragment>)}</div>)}</section>
      <Location />
      <section className="bg-white py-14"><div className="container mx-auto grid gap-8 px-4 lg:grid-cols-2 lg:items-center"><div><h2 className="subheading">A Connected Address</h2><p className="mt-5 leading-7 text-gray-700">{project.location}. A place that keeps everyday destinations within easy reach while giving you a home that feels apart from the rush.</p></div><Image src={project.locationImage} alt={`${project.name} location`} width={1000} height={720} className="w-full rounded-md object-cover" /></div></section>
      <div id="enquire"><QueryForm /></div><Footer /><EnquireNow />
    </main>
  );
}
