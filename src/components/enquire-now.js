import Link from "next/link";
import Image from "next/image";
import WhatsappIcon from "./icons/whatsapp-icon";

export default function FloatingButtons() {
  return (
    <>
      {/* Enquire Now Button */}
      <div className="fixed right-0 top-[26%] z-50 origin-bottom-right -rotate-90 primary-btn px-4 py-2 text-gray-50">
        <Link href={"#enquire-now"} scroll>
          <span className="block">Enquire Now</span>
        </Link>
      </div>

      {/* WhatsApp Button */}
      <div className="fixed right-0 top-[50%] z-50 bg-green-500 px-2 py-2 rounded-l-md">
        <Link
          href="https://api.whatsapp.com/send?phone=919787010000&text=I%20am%20interested%20in%20the%20project"
          target="_blank"
          className="flex items-center justify-center"
        >
          <WhatsappIcon className="w-5 h-5" fill="white" />
        </Link>
      </div>

      {/* Phone Button */}
      <div className="fixed right-0 top-[58%] z-50 bg-[#1a0f54] px-2 py-2 rounded-l-md">
        <Link
          href="tel:+919787010000"
          className="flex items-center justify-center"
        >
          <Image
            src="/images/icons/phone-icon.png"
            alt="Phone Icon"
            width={20}
            height={20}
          />
        </Link>
      </div>
    </>
  );
}
