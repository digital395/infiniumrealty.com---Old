import Image from "next/image";
import Link from "next/link";
import WhatsappIcon from "./icons/whatsapp-icon";

export default function FloatingButtons() {
  return (
    <>
      <div className="fixed right-3 top-[40%] z-50 flex flex-col items-center gap-3">
        {/* WhatsApp Button */}
        <Link
          href="https://api.whatsapp.com/send?phone=919787010000&text=I%20am%20interested%20in%20the%20project"
          target="_blank"
          className="bg-green-500 w-10 h-10 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition"
        >
          <WhatsappIcon className="w-5 h-5" fill="white" />
        </Link>

        {/* Call Button */}
        <a
          href="tel:+919787010000"
          className="bg-[#1a0f54] w-10 h-10 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition"
        >
          <Image
            src="/images/icons/phone-icon.png"
            alt="Call"
            width={32}
            height={32}
          />
        </a>
      </div>
    </>
  );
}
