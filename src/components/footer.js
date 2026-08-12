import Image from "next/image";
import Link from "next/link";
import Popup from "reactjs-popup";
import WhatsappIcon from "./icons/whatsapp-icon";
import Facebook from "../../public/images/svgs/facebook";
import Instagram from "../../public/images/svgs/instagram";
import Linkedin from "../../public/images/svgs/linkedin";
import TwitterFooter from "../../public/images/svgs/twitter-footer";
import Youtube1 from "../../public/images/svgs/youtube1";

export default function () {
  return (
    <>
      <footer className="w-full bg-gray-200 px-4 py-14 relative">
        <div className="container mx-auto grid lg:grid-cols-12 items-start justify-center gap-12">
          <div className="flex flex-col gap-4 items-start justify-center col-span-2">
            {/* Logo */}
            <Image
              src="/images/infinium-logo-new.png"
              width={200}
              height={90}
              alt="Logo"
              quality={100}
            />

            {/* Two Badge Icons 
            <div className="flex gap-3">
              <Image
                src="/images/batch-new-banner/certificate-removebg.png" // change to your icon path
                width={60}
                height={22}
                alt="Badge 1"
              />
              <Image
                src="/images/batch-new-banner/bg-remove-tuv.png" // change to your icon path
                width={112}
                height={32}
                alt="Badge 2"
              />
            </div>*/}
          </div>

          <div className="flex flex-col gap-6 items-start justify-center col-span-2">
            <h4 className="text-2xl"> Contact </h4>
            <p className="text-gray-700 text-sm">
              No. 1733/1, 2nd Floor, Trichy Rd, <br />
              Olympus, Ramanathapuram, <br />
              Coimbatore - 641 045
            </p>
            <p className="text-gray-600 text-sm">
              <Link href="mailto:info@infinium.com">
                sales@infiniumrealty.com
              </Link>
              <br />
              <Link className="underline" href="tel:+919787010000">
                +91-97870-10000
              </Link>
              , <br />
              <Link className="underline" href="tel:+9104223524400">
                0422-3524400{" "}
              </Link>
            </p>
          </div>

          <div className="flex flex-col gap-6 items-start justify-center col-span-2">
            <h4 className="text-2xl"> Useful Links </h4>
            <ul className="text-gray-700 text-md">
              <li>
                <Link href="/# /" className="hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/team" className="hover:underline">
                  Team
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:underline">
                  Blogs
                </Link>
              </li>
              <li>
                <Link href="/awards" className="hover:underline">
                  Awards
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:underline">
                  Testimonials
                </Link>
              </li>

              <li>
                <Link
                  href={"https://in.indeed.com/cmp/Infinium-Developers/jobs"}
                  target="__blank"
                  className="hover:underline"
                >
                  Careers
                </Link>
              </li>

              <li>
                <Link href="/contact-us" className="hover:underline">
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:underline"
                  target="__blank"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-6 items-start justify-center col-span-2">
            <h4 className="text-2xl"> All Projects </h4>
            <ul className="text-gray-700 text-md">
              <li>
                <Link href={"/projects"} className="hover:underline">
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href={"/projects/infinium-altitude-apartments"}
                  className="hover:underline"
                >
                  Infinium Altitude
                </Link>
              </li>
              <li>
                <Link
                  href={"/projects/infinium-lotus-meadows"}
                  className="hover:underline"
                >
                  Infinium-lotus-meadows
                </Link>
              </li>
              <li>
                <Link
                  href={"/projects/4bhk-villas-for-sale-coimbatore-central-16"}
                  className="hover:underline"
                >
                  Infinium Central 16
                </Link>
              </li>
              <li>
                <Link
                  href={
                    "/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore"
                  }
                  className="hover:underline"
                >
                  Infinium Crimson Crest
                </Link>
              </li>
              <li>
                <Link
                  href={
                    "/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore"
                  }
                  className="hover:underline"
                >
                  Infinium Sky 9
                </Link>
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-6 items-start justify-center col-span-2">
            <h4 className="text-2xl">Keywords</h4>
            <ul className="text-gray-700 text-md">
              <li>
                <Link
                  href="https://infiniumrealty.com/projects/4bhk-villas-for-sale-coimbatore-central-16"
                  className="hover:underline"
                >
                  Villas in Ramanathapuram
                </Link>
              </li>
              <li>
                <Link
                  href="https://infiniumrealty.com/projects/4bhk-villas-for-sale-coimbatore-central-16"
                  className="hover:underline whitespace-nowrap"
                >
                  Luxury Villas in Ramanathapuram
                </Link>
              </li>
              <li>
                <Link
                  href={
                    "https://infiniumrealty.com/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore"
                  }
                  className="hover:underline"
                >
                  Flats in Peelamedu
                </Link>
              </li>
              <li>
                <Link
                  href={
                    "https://infiniumrealty.com/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore"
                  }
                  className="hover:underline"
                >
                  Apartments in Peelamedu
                </Link>
              </li>
              <li>
                <Link
                  href={
                    "https://infiniumrealty.com/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore "
                  }
                  className="hover:underline"
                >
                  Apartments in Goldwins
                </Link>
              </li>
              <li>
                <Link
                  href={
                    "https://infiniumrealty.com/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore "
                  }
                  className="hover:underline"
                >
                  Flats in Avinashi Road
                </Link>
              </li>
              <li>
                <Link
                  href={
                    "https://infiniumrealty.com/projects/infinium-lotus-meadows "
                  }
                  className="hover:underline"
                >
                  Villas in Saravanampatti
                </Link>
              </li>
              <li>
                <Link
                  href={
                    "https://infiniumrealty.com/projects/infinium-lotus-meadows "
                  }
                  className="hover:underline"
                >
                  Luxury Villas in Saravanampatti
                </Link>
              </li>
              <li>
                <Link
                  href={
                    "https://infiniumrealty.com/projects/infinium-lotus-meadows "
                  }
                  className="hover:underline"
                >
                  Flats in Saravanampatti
                </Link>
              </li>
              <li>
                <Link
                  href={
                    "https://infiniumrealty.com/projects/infinium-lotus-meadows "
                  }
                  className="hover:underline"
                >
                  Apartments in Saravanampatti
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-6 items-start justify-center col-span-2">
            <h4 className="text-2xl">Follow Us</h4>
            <div className="flex flex-col gap-4">
              <Link
                href="https://www.facebook.com/InfiniumDevelopers"
                target="_blank"
              >
                <Facebook />
              </Link>
              <Link
                href="https://www.instagram.com/infiniumdevelopers/"
                target="_blank"
              >
                <Instagram />
              </Link>
              <Link
                href="https://www.linkedin.com/company/infinium-developers/"
                target="_blank"
              >
                <Linkedin />
              </Link>
              <Link href="https://twitter.com/infinium_realty" target="_blank">
                <TwitterFooter />
              </Link>
              <Link
                href="https://www.youtube.com/@InfiniumDevelopers"
                target="_blank"
              >
                <Youtube1 />
              </Link>
            </div>
          </div>
        </div>
      </footer>

      <div className="w-full top-head text-xs">
        <p className="text-center">Design & Developed by Black Coffee Brands</p>
      </div>
    </>
  );
}
