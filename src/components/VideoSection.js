import { useState } from "react";

export default function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="w-full flex flex-col items-center py-12 bg-gray-50">
      {/* Heading */}
      <h2 className="text-3xl font-bold mb-6" style={{ color: "#282262" }}>
        Introducing the Infinihome
      </h2>

      {/* Video Container */}
      <div className="md:w-8/12 w-full">
        <div
          className="relative w-full h-0"
          style={{ paddingBottom: "50.25%" }} // keeps aspect ratio
        >
          {!isPlaying ? (
            <div
              className="absolute top-0 left-0 w-full h-full cursor-pointer"
              onClick={() => setIsPlaying(true)}
            >
              {/* Preview image */}
              <img
                src="/images/infinium/Comp 11550.jpg" // replace with your preview image
                alt="Video Preview"
                className="w-full h-full object-cover rounded-lg"
              />
              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-16 w-16 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          ) : (
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/n-E18wJGFNE?autoplay=1"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
      </div>
    </section>
  );
}
