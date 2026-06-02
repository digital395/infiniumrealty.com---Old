import { useEffect, useState } from "react";

export default function VideoTestimonialsSection() {
  const testimonialVideos = [
    {
      id: "_prSuuaMaa4",
      url: "https://youtube.com/shorts/_prSuuaMaa4?si=_ZV0Kv9dwyjfhkKl",
      title: "Infinium testimonial short 1",
    },
    {
      id: "oh1Wf3oLaIE",
      url: "https://youtube.com/shorts/oh1Wf3oLaIE?si=ro0gXMSiRdgf-QXs",
      title: "Infinium testimonial short 2",
    },
    {
      id: "XIFTprCYft0",
      url: "https://youtube.com/shorts/XIFTprCYft0",
      title: "Infinium testimonial short 3",
    },
    {
      id: "0KSZ3cJO3hE",
      url: "https://youtube.com/shorts/0KSZ3cJO3hE",
      title: "Infinium testimonial short 4",
    },
    {
      id: "zSz1MpK4xtU", // ✅ NEW VIDEO ADDED
      url: "https://www.youtube.com/shorts/zSz1MpK4xtU",
      title: "Infinium testimonial short 5",
    },
  ];

  const visibleVideoCount = 3;
  const loopingVideos = [
    ...testimonialVideos.slice(-visibleVideoCount),
    ...testimonialVideos,
    ...testimonialVideos.slice(0, visibleVideoCount),
  ];

  const [videoSlideIndex, setVideoSlideIndex] = useState(visibleVideoCount);
  const [videoTransitionEnabled, setVideoTransitionEnabled] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setVideoSlideIndex((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const handleVideoTrackTransitionEnd = () => {
    if (videoSlideIndex >= testimonialVideos.length + visibleVideoCount) {
      setVideoTransitionEnabled(false);
      setVideoSlideIndex(visibleVideoCount);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setVideoTransitionEnabled(true));
      });
      return;
    }

    if (videoSlideIndex <= 0) {
      setVideoTransitionEnabled(false);
      setVideoSlideIndex(testimonialVideos.length);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setVideoTransitionEnabled(true));
      });
    }
  };

  const goToNextVideoSlide = () => {
    setVideoSlideIndex((prev) => prev + 1);
  };

  const goToPrevVideoSlide = () => {
    setVideoSlideIndex((prev) => prev - 1);
  };

  return (
    <section className="w-full flex flex-col items-center py-12 bg-gray-50">
      <h2 className="text-3xl font-bold mb-6" style={{ color: "#282262" }}>
        Life at Infinium: Through Their Eyes
      </h2>

      <div className="md:w-8/12 w-full px-4">
        <div className="relative overflow-hidden">
          <button
            type="button"
            aria-label="Previous video"
            onClick={goToPrevVideoSlide}
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2 h-10 w-10 rounded-full bg-black/60 text-white text-xl flex items-center justify-center hover:bg-black/75"
          >
            &#8249;
          </button>

          <button
            type="button"
            aria-label="Next video"
            onClick={goToNextVideoSlide}
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 h-10 w-10 rounded-full bg-black/60 text-white text-xl flex items-center justify-center hover:bg-black/75"
          >
            &#8250;
          </button>

          <div
            className={`flex ${
              videoTransitionEnabled
                ? "transition-transform duration-700 ease-in-out"
                : ""
            }`}
            style={{
              transform: `translateX(-${videoSlideIndex * (100 / 3)}%)`,
            }}
            onTransitionEnd={handleVideoTrackTransitionEnd}
          >
            {loopingVideos.map((video, idx) => (
              <a
                key={`${video.id}-${idx}`}
                href={video.url}
                target="_blank"
                rel="noreferrer"
                className="relative shrink-0 basis-1/3 px-2"
              >
                <div className="relative w-full aspect-[9/16] overflow-hidden rounded-lg bg-black">
                  <img
                    src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                    alt={video.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="absolute inset-2 flex items-center justify-center bg-black/30 rounded-lg">
                  <span className="h-12 w-12 rounded-full bg-white/90 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-[#282262]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
