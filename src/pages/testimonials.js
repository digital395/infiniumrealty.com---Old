import Link from "next/link";
import { useEffect, useState } from "react";
import Header from "@/components/header";
import QueryForm from "@/components/query-form";
import Footer from "@/components/footer";
import VideoTestimonialsSection from "@/components/video-testimonials-section";

export default function Testimonials() {
  const [activeReview, setActiveReview] = useState(0);
  const homeownerReviews = [
    {
      name: "Vignesh Manickam",
      role: "Homeowner",
      message:
        "As an avid real estate enthusiast, this project, particularly its location, is fantastic. The people at the site office are quite pleasant.",
      image: "/images/ttl.jpeg",
    },
    {
      name: "Ravichandran Aravind",
      role: "Homeowner",
      message:
        "Infinium Central 16 is a gated community area with all premium individual villas, with all nearby amenities.",
        image: "/images/ttl.jpeg",
    },
    {
      name: "Aarti Vijay Kumar",
      role: "Homeowner",
      message:
        "One of its best. People with great knowledge worked by understanding our preferences, and the paperwork was easy. They made our dream home easier to achieve.",
        image: "/images/ttl.jpeg",
    },
    {
      name: "Shanthi Jayaraj",
      role: "Homeowner",
      message:
        "Great location and the building is near Nehru Nagar residential area. KMCH Hospital, Broadway Mall, Terns Restaurant, and Chaitanya School are in close proximity.",
        image: "/images/ttl.jpeg",
    },
    {
      name: "Kiruba Nandam",
      role: "Homeowner",
      message:
        "The finishing touches show their dedication to quality. The team worked diligently to meet our standards. The crew was on time, hardworking, and professional. The work quality exceeded our expectations.",
        image: "/images/ttl.jpeg",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % homeownerReviews.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [homeownerReviews.length]);

  const getVisibleReviewIndex = (offset) =>
    (activeReview + offset + homeownerReviews.length) % homeownerReviews.length;

  return (
    <>
      <Header />
      <section className="flex flex-col gap-2 container mx-auto pt-12 blue-text">
        <h1 className="text-center text-xl">Testimonials</h1>
        <div className="flex gap-4 items-center justify-center text-xs">
          <Link className="underline" href={"/"}>
            Home
          </Link>{" "}
          &gt; <span className="text-gray-400">Testimonials</span>
        </div>
      </section>

      <section className="bg-[#e8e8ea] mt-10 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-[38px] font-semibold text-black leading-tight">
            Their Home, Their Stories
          </h2>
          <div className="mt-10 flex flex-col lg:flex-row items-center gap-10 lg:gap-14 max-w-[980px] mx-auto">
            <img
              src="/images/testimonialsimg.jpeg"
              alt="Happy family testimonial"
              className="w-full lg:w-[520px] h-auto object-cover"
            />
            <div className="w-full lg:w-[420px]">
              <h3 className="text-[38px] font-semibold text-black leading-[1.12]">
                Families take pride in calling Infinium 'home'
              </h3>
              <p className="text-[16px] text-[#5f5f5f] leading-[1.9] mt-6">
                At Infinium, we do not just build houses; we create homes built
                with trust, love, and thoughtful design. Owning a home with
                well-engineered architecture, modern amenities, and open spaces
                truly offers value for money. Each resident here has a beautiful
                story to narrate on why they could not resist owning a home at
                Infinium. Listen to our proud homeowners.
              </p>
            </div>
          </div>
        </div>
      </section>

      <VideoTestimonialsSection />

      <section className="bg-[#f1f1f1] py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-[34px] font-semibold text-black">
            What Our Homeowners Are Saying
          </h2>
          <div className="mt-12 max-w-[1040px] mx-auto grid lg:grid-cols-[1fr_1.2fr] gap-10 items-center">
            <div className="flex items-center gap-5">
              <div className="flex flex-col gap-4">
                <button
                  type="button"
                  aria-label="Previous review"
                  className="h-9 w-9 rounded-full border border-[#d8d8d8] text-[#3e3e7f] text-lg leading-none"
                  onClick={() =>
                    setActiveReview(
                      (prev) =>
                        (prev - 1 + homeownerReviews.length) %
                        homeownerReviews.length
                    )
                  }
                >
                  &#710;
                </button>
                <button
                  type="button"
                  aria-label="Next review"
                  className="h-9 w-9 rounded-full border border-[#d8d8d8] text-[#3e3e7f] text-lg leading-none"
                  onClick={() =>
                    setActiveReview((prev) => (prev + 1) % homeownerReviews.length)
                  }
                >
                  &#709;
                </button>
              </div>

              <div className="w-full flex flex-col gap-3">
                {[-1, 0, 1].map((offset) => {
                  const idx = getVisibleReviewIndex(offset);
                  const review = homeownerReviews[idx];
                  const isActive = offset === 0;

                  return (
                    <article
                      key={`${review.name}-${idx}`}
                      className={`p-5 transition-all ${
                        isActive
                          ? "bg-[#ececec] text-[#2f2f2f]"
                          : "bg-transparent text-[#b2b2b2]"
                      }`}
                    >
                      <div
                        className={`text-[52px] leading-none font-semibold ${
                          isActive ? "text-[#2f2a70]" : "text-[#c9c9d9]"
                        }`}
                      >
                        "
                      </div>
                      <p className="text-[16px] leading-8 -mt-3">{review.message}</p>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#f7f7f7] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
              <img
                src={homeownerReviews[activeReview].image}
                alt={homeownerReviews[activeReview].name}
                className="w-full h-[360px] object-cover"
              />
              <div className="text-center py-6">
                <h3 className="text-[28px] text-[#2f2f2f]">
                  {homeownerReviews[activeReview].name}
                </h3>
                <p className="text-[#8f8f8f] mt-1 text-sm">
                  {homeownerReviews[activeReview].role}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <QueryForm />
      <Footer />
    </>
  );
}