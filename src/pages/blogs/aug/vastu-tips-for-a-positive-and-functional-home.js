import { Roboto } from "next/font/google";
import Head from "next/head";
import Header from "@/components/header";
import Projects from "@/components/projects";
import Footer from "@/components/footer";
import Whatsapp from "@/components/whatsapp";
import Link from "next/link";
import Image from "next/image";

const inter = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
});

export default function BlogPage() {
  return (
    <main className={`min-h-screen ${inter.className}`}>
      <Head>
        <title>Vastu Tips for a Positive and Functional Home | Infinium Realty</title>
        <meta
          name="description"
          content="Looking for the perfect Vastu-compliant home? Discover practical Vastu tips for positive energy, better health, and financial growth in your new home. Infinium Developers explains what really matters."
        />
        <meta property="og:title" content="Vastu Tips for a Positive and Functional Home | Infinium Realty" />
        <meta property="og:description" content="Looking for the perfect Vastu-compliant home? Discover practical Vastu tips for positive energy, better health, and financial growth in your new home. Infinium Developers explains what really matters." />
        <meta property="og:image" content="/images/blogs/aug/infiniumblog-aug-01.webp" />
      </Head>

      <Header />

      <section className="flex flex-col gap-2 container mx-auto pt-12 blue-text">
        <div className="flex gap-4 items-center justify-center px-4">
          <Link className="underline" href="/">Home</Link>
          <span>&gt;</span>
          <Link className="underline" href="/blogs">Blogs</Link>
          <span>&gt;</span>
          <span className="text-gray-400">Vastu Tips for a Positive and Functional Home</span>
        </div>
      </section>

      <section className="container mx-auto px-4 py-14">
        <div className="flex flex-col gap-12 justify-start items-center">
          <div className="grid gap-12 w-full">
            <div className="relative flex flex-col gap-6 items-start justify-center lg:w-2/3 mx-auto">
              <h1 className="text-left text-3xl">Vastu Tips for a Positive and Functional Home</h1>

              <div className="text-gray-500 flex items-center justify-start gap-4">
                <span>
                  <Image src="/images/icons/calendar.png" width={15} height={15} alt="Calendar" />
                </span>
                <span>5th August 2026</span>
                <span>
                  <Image src="/images/icons/user.png" width={12} height={12} alt="Author" />
                </span>
                <span>By - Infinium</span>
              </div>

              <div className="relative min-h-[300px] lg:min-h-[500px] w-full mx-auto">
                <Image
                  src="/images/blogs/aug/vaastu990x500.webp"
                  fill
                  alt="Vastu Tips for a Positive and Functional Home"
                  className="object-contain object-right"
                />
              </div>
              <p className="text-gray-500">
                <span className="text-8xl text-black">M</span>ost Vastu advice online falls into two camps. Either it's a giant list of dos and don'ts with no explanation, or it gets so technical you close the tab halfway through. If you're actually house-hunting right now, you don't need either. You need to know what to check when you're standing in a flat, deciding whether it feels right.

Here's what actually matters.
              </p>
              <p className="text-gray-500 font-bold">Start with the front door</p>
              <p className="text-gray-500">The main entrance is where most Vastu conversations begin, and there's a reason for that. Homes facing North, East, or North-East are generally considered the strongest picks. Next time you're on a site visit, ask which way the door faces before you even step inside. It takes ten seconds and tells you a lot.</p>
              <p className="text-gray-500 font-bold">The kitchen has a spot too</p>
              <p className="text-gray-500">South-East is the traditional placement for the kitchen, tied to the fire element. There's a practical side to this as well. Kitchens in that corner tend to catch better morning light and airflow, so cooking there is genuinely more pleasant, not just symbolically correct.</p>
              <p className="text-gray-500 font-bold">Where you sleep matters</p>
              <p className="text-gray-500">South-West is considered the anchor point of the home, which is why it's the go-to direction for the master bedroom. Families who follow this placement often say it just feels more settled. Whether that's Vastu or good instinct, it's hard to separate.</p>
              <p className="text-gray-500 font-bold">Don't block the center</p>
              <p className="text-gray-500">Every home has a Brahmasthan, the open core at the center of the layout. Piling furniture, a staircase, or storage into that space is one of the more common mistakes people make without realizing it. Leave it open. Your home will breathe better for it, literally.</p>
              <p className="text-gray-500 font-bold">North-East is for water and worship</p>
              <p className="text-gray-500">Pooja rooms, overhead tanks, water features — North-East is where these traditionally sit. It's associated with clarity, which is probably why so many homes tuck their prayer space into that corner.</p>
              <p className="text-gray-500 font-bold">One thing to avoid completely</p>
              <p className="text-gray-500">A toilet in the North-East or dead center of the floor plan is considered one of the worst layout mistakes in Vastu. It's also surprisingly common in badly planned apartments. Check the floor plan for this before anything else.</p>
              <p className="text-gray-500 font-bold">Light does more than Vastu ever could</p>
              <p className="text-gray-500">Beyond directions and corners, Vastu keeps coming back to one idea: let light and air move through the house. A home that's bright and cross-ventilated just works better, day to day, regardless of what tradition says about it.</p>
              <p className="text-gray-500 font-bold">Where Infinium comes in</p>
              <p className="text-gray-500">We build Vastu compliance into our floor plans from day one, not as a checklist we run at the end. Door placement, room zones, ventilation, all of it is thought through before the first brick goes up.
</p>
<p className="text-gray-500">
  We build Vastu compliance into our floor plans from day one, not as a
  checklist we run at the end. Door placement, room zones, ventilation,
  all of it is thought through before the first brick goes up.
</p>

<p className="text-gray-500">
  If you're looking for a home that respects Vastu without sacrificing
  modern design, it's worth seeing what we're building next.
</p>

<p className="text-gray-500">
  Talk to our team at Infinium Developers and find a home that gets it
  right, structurally and spiritually.
</p>

            </div>
          </div>
        </div>
      </section>

      <Projects />
      <Footer />
      <Whatsapp />
    </main>
  );
}
