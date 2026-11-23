import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Popup from "reactjs-popup";
import Facebook from "../../public/images/svgs/facebook";
import Instagram from "../../public/images/svgs/instagram";
import Linkedin from "../../public/images/svgs/linkedin";
import Twitter from "../../public/images/svgs/twitter";
import Youtube1 from "../../public/images/svgs/youtube1";

export default function ({ isSticky = 0 }) {
  const menuIconRef = useRef();
  const menuRef = useRef();
  const [menuicon, setMenuicon] = useState("|||");
  const [scroll, setScroll] = useState(0);
  const [headerTop, setHeaderTop] = useState(0);
  useEffect(() => {
    const header = document.querySelector("#header");
    setHeaderTop(header.offsetTop);
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScroll = ({}) => {
    setScroll(window.scrollY);
  };

  const openMenu = () => {
    if (menuRef.current.classList.contains("hidden")) {
      setMenuicon("X");
      menuRef.current.classList.remove("hidden");
    } else {
      setMenuicon("|||");
      menuRef.current.classList.add("hidden");
    }
  };

  const completedProjects = [
    {
      name: "Crimson Crest – Peelamedu",
      href: "/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore",
    },
    {
      name: "Sky 9 – Goldwins",
      href: "/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore",
    },
  ];

  const ongoingProjects = [
    {
      name: "Harmony - Avinashi Road",
      href: "/projects/infinium-harmony",
    },
    {
      name: "Onelife – Vedapatti",
      href: "https://onelifehomes.com/vedapatti/",
    },
    {
      name: "Altitude – Ganapathy",
      href: "/projects/infinium-altitude-apartments",
    },
    {
      name: "Lotus Meadows – Saravanampatti",
      href: "/projects/infinium-lotus-meadows",
    },
    {
      name: "Central 16 – Ramanathapuram",
      href: "/projects/4bhk-villas-for-sale-coimbatore-central-16",
    },
  ];
  const upcomingProjects = [
    {
      name: "Infinium SHIS",
      href: "",
    },
    // {
    //   name: "Harmony Villa",
    //   href: "/projects/harmony-villa",
    // },
    // {
    //   name: "Harmony Apartments",
    //   href: "/projects/harmony-apartments",
    // }
  ];
  return (
    <header
      id="header"
      className={`w-full p-2 shadow-lg ${
        isSticky ? "fixed lg:top-6" : "relative"
      } top-0 z-50 left-0 bg-white ${scroll > headerTop ? "is-sticky" : ""}`}
    >
      <Head>
        {/* Existing Tags */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-0GBBQ6D5DW"
        ></script>
        <script
          async
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-0GBBQ6D5DW');`,
          }}
        ></script>

        {/* Facebook Pixel */}
        <script
          async
          src="https://www.facebook.com/tr?id=3533616360281235&ev=PageView&noscript=1"
        ></script>
        <script
          async
          dangerouslySetInnerHTML={{
            __html: `
      !function(f,b,e,v,n,t,s){
        if(f.fbq)return;n=f.fbq=function(){
          n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)
        };
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)
      }(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', '3533616360281235');
      fbq('track', 'PageView');`,
          }}
        ></script>

        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-TCXXQG5F');`,
          }}
        />

        {/* Google Ads Tag */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-16889636551"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'AW-16889636551')`,
          }}
        />

        {/* ✅ Newly Added Google Tag */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-2W6FM6M3W7"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-2W6FM6M3W7');`,
          }}
        ></script>

        {/* Facebook Pixel NoScript Fallback */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<img height="1" width="1" style="display:none"
        src="https://www.facebook.com/tr?id=3533616360281235&ev=PageView&noscript=1"/>`,
          }}
        ></noscript>
      </Head>

      <div className="flex items-center justify-between container mx-auto">
        <div className="flex items-center gap-4">
          <Link href={"/"}>
            <Image
              src="/images/infinium-logo-new.png"
              width={120}
              height={40}
              className="w-24 md:w-auto"
            />
          </Link>
          {/**   <Link href={"/"}>
            <Image
              src="/images/batch-new-banner/tuv.jpg"
              width={80}
              height={30}
              className="w-12 md:w-auto"
            />
          </Link>
          <Link href={"/"}>
            <Image
              src="/images/batch-new-banner/certificate-removebg.png"
              width={50}
              height={20}
              className="w-10 md:w-auto"
            />
          </Link>*/}
          <Link href={"https://onelifehomes.com/vedapatti/"}>
            <Image
              src="/images/banners/one-life-logo.png"
              width={120}
              height={40}
              className="w-10 md:w-auto"
            />
          </Link>
        </div>

        <div
          ref={menuIconRef}
          onClick={openMenu}
          className="mobile-menu-icon select-none lg:hidden absolute right-4 text-3xl origin-center rotate-90 cursor-pointer"
        >
          {menuicon}
        </div>
        <div
          ref={menuRef}
          className={`${
            menuicon === "X" ? "flex" : "hidden"
          } flex-col lg:flex lg:flex-row gap-6 absolute lg:static top-full left-0 w-full lg:w-auto bg-white lg:bg-transparent p-6 lg:p-0`}
        >
          <ul className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
            <li className="">
              <Link href={"/"}>Home</Link>
            </li>
            <li className="">
              <Link href={"/infinium"}>Infinihome</Link>
            </li>

            <li className="py-1 hover:text-primary relative group border-none outline-none hover:outline-none">
              <Popup
                trigger={
                  <button className="flex items-center ">
                    About
                    <svg
                      className="w-4 h-4 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      ></path>
                    </svg>
                  </button>
                }
                on={"click"}
                position={"bottom left"}
                arrow={false}
              >
                <ul className="absolute bg-white border-gray-200 mt-2 py-2 w-40 font-light text-sm">
                  <li className="px-4 py-2 text-primary hover:bg-gray-100 outline-none border-none hover:outline-none font-light">
                    <Link href={"/about-us"}>About Us</Link>
                  </li>
                  <li className="px-4 py-2 text-primary hover:bg-gray-100 outline-none border-none hover:outline-none font-light">
                    <Link href={"/team"}>Team</Link>
                  </li>
                </ul>
              </Popup>
            </li>

            <li className="py-1 hover:text-primary relative group border-none outline-none hover:outline-none">
              <Popup
                trigger={
                  <button className="flex items-center ">
                    <Link href={"/projects"}>Projects</Link>
                    <svg
                      className="w-4 h-4 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      ></path>
                    </svg>
                  </button>
                }
                on={"click"}
                position={"bottom left"}
                arrow={false}
              >
                <ul className="absolute bg-white border-gray-200 mt-2 py-2 w-72 font-light text-sm">
                   
                 <li className="mt-2 border-t bg-[#292861] px-4 py-2 font-semibold text-white">
  Ongoing Projects
</li>

                  {ongoingProjects.map((project) => (
                    <li
                      key={project.name}
                      className="px-4 py-2 text-primary hover:bg-gray-100"
                    >
                      <Link href={project.href}>{project.name}</Link>
                    </li>
                  ))}
                 <li className="mt-2 border-t bg-[#292861] px-4 py-2 font-semibold text-white">
                    Upcoming Projects
                  </li>

                  {upcomingProjects.map((project) => (
                    <li
                      key={project.name}
                      className="px-4 py-2 text-primary hover:bg-gray-100"
                    >
                      <Link href={project.href}>{project.name}</Link>
                    </li>
                  ))}
                 <li className="mt-2 border-t bg-[#292861] px-4 py-2 font-semibold text-white">
                    Completed Projects
                  </li>

                  {completedProjects.map((project) => (
                    <li
                      key={project.name}
                      className="px-4 py-2 text-primary hover:bg-gray-100"
                    >
                      <Link href={project.href}>{project.name}</Link>
                    </li>
                  ))}

                  {/* Ongoing Projects */}
                </ul>
              </Popup>
            </li>
            <li className="">
              <Link href={"/testimonials"}>Testimonials</Link>
            </li>
            <li className="">
              <Link href={"/blogs"}>Blogs</Link>
            </li>
            <li className="">
              <Link href={"/awards"}>Awards</Link>
            </li>

            <li className="">
              <Link
                href={"https://in.indeed.com/cmp/Infinium-Developers/jobs"}
                target="__blank"
              >
                Careers
              </Link>
            </li>
            <li className="">
              <Link href={"/contact-us"}>Contact</Link>
            </li>
          </ul>
          <div className="social gap-2 flex mt-10 mx-4 lg:mx-0 lg:mt-0 justify-self-end">
            <a
              href="https://www.facebook.com/InfiniumDevelopers"
              target="_blank"
            >
              <Facebook />
            </a>
            <a
              href="https://www.instagram.com/infiniumdevelopers/"
              target="_blank"
            >
              <Instagram />
            </a>
            <a
              href="https://www.linkedin.com/company/infinium-developers/"
              target="_blank"
            >
              <Linkedin />
            </a>
            <a href="https://twitter.com/infinium_realty" target="_blank">
              <Twitter />
            </a>
            <a
              href="https://www.youtube.com/@InfiniumDevelopers"
              target="_blank"
            >
              <Youtube1 />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
