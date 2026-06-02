import Image from "next/image";

export default function () {
  return (
    <section id="location" className="w-full flex flex-col pt-2 gap-8">
      <h4 className="subheading w-full text-center">Location</h4>
      <div className="grid lg:grid-cols-2 gap-0">
        <div className="relative min-h-[300px] w-full col-span-1">
          <Image
            src="/images/projects/crimson/location-map1.jpg"
            fill
            priority
            quality={100}
            className="object-contain"
          />
        </div>

        <div className="px-8 pb-8">
          <h4 className="text-2xl w-full mb-4 mt-4 lg:mt-0">
            Location Advantages
          </h4>
          <ul className="flex list-none flex-col gap-6">
            <li className="flex items-center justify-start gap-4">
              <span className="text-4xl gold-text">*</span>
              <p>
                Located 2 mins from TIDEL Park off Avinashi Road, within 5 mins
                from KMCH, Broadway Cinemas and Coimbatore International Airport
              </p>
            </li>
            <li className="flex items-center justify-start gap-4">
              <span className="text-4xl gold-text">*</span>
              Close proximity to various colleges, hospitals, malls and
              restaurants
            </li>
            <li className="flex items-center justify-start gap-4">
              <span className="text-4xl gold-text">*</span>
              Coimbatore's reputed schools and colleges including Suguna Pips,
              Chandrakanthi Public School, Vidya Niketan School, RAK's
              Pallikkodam, Rathinam International Public School, PSG Public
              School, PSG College of Art & Science, PSG College of Technology,
              PSGR Krishnammal, Coimbatore Institute of Technology, GRD School
              of Commerce, Coimbatore Medical College and many more within
              5-to-10-minute drive
            </li>
            <li className="flex items-center justify-start gap-4">
              <span className="text-4xl gold-text">*</span>
              Coimbatore's reputed hospitals including KMCH, Aravind Eye
              Hospital, PSG Hospitals, Royal Care and many more within
              5-to10-minute drive
            </li>
            <li className="flex items-center justify-start gap-4">
              <span className="text-4xl gold-text">*</span>
              Broadway Megaplex and Fun Republic Mall within 5-to-10-minute
              drive
            </li>
          </ul>
        </div>
      </div>
      <div className="relative w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m16!1m10!1m3!1d162183.54753095208!2d77.0105945890616!3d11.048029633321022!2m1!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8576b9c4aa98d%3A0x92d615b702370f8b!2sInfinium%20Crimson%20Crest!5e0!3m2!1sen!2sin!4v1726565804778!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </section>
  );
}
