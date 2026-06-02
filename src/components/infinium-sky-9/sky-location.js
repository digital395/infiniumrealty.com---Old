import Image from "next/image";

export default function () {
  return (
    <section id="location" className="w-full flex flex-col py-4 gap-8">
      <h4 className="subheading w-full text-center">Location Advantages</h4>
      <div className="grid lg:grid-cols-2 gap-0">
        <div className="relative min-h-[300px] w-full col-span-1">
          <Image
            src="/images/projects/sky-9/location-map.jpg"
            fill
            priority
            quality={100}
            className="object-cover"
          />
        </div>

        <div className="px-8 py-8">
          <ul className="flex list-none flex-col gap-4">
            <li className="flex items-start justify-start gap-4">
              <span className="text-4xl gold-text">*</span>
              <p>
                Located 2 mins off Avinashi Road, within 5 mins from KMCH,
                Broadway Cinemas, 10 mins drive from Coimbatore International
                Airport & TIDEL Park
              </p>
            </li>
            <li className="flex items-start justify-start gap-4">
              <span className="text-4xl gold-text">*</span>
              <p>
                Close proximity to various colleges, hospitals, malls and
                restaurants
              </p>
            </li>
            <li className="flex items-start justify-start gap-4">
              <span className="text-4xl gold-text">*</span>
              <p>
                Coimbatore's reputed schools and colleges including Suguna Pips,
                Chandrakanthi Public School, RAK's Pallikkodam, Rathinam
                International Public School, PSG College of Arts & Science,
                Coimbatore Institute of Technology, GRD School of Commerce,
                Coimbatore Medical College and many more within 5 to 10 mins
                drive
              </p>
            </li>
            <li className="flex items-start justify-start gap-4">
              <span className="text-4xl gold-text">*</span>
              <p>
                Coimbatore's reputed hospitals including KMCH, Aravind Eye
                Hospital, PSG Hospitals, Royal Care and many more within 5 to 10
                mins drive
              </p>
            </li>
            <li className="flex items-start justify-start gap-4">
              <span className="text-4xl gold-text">*</span>
              <p>
                Broadway Cinemas and Fun Republic Mall within 5 to 10 mins drive
              </p>
            </li>
            <li className="flex items-start justify-start gap-4">
              <span className="text-4xl gold-text">*</span>
              <p>Access to Salem-Kochi Highway within 5 mins drive</p>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d978.3237124292845!2d77.046514!3d11.050663!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8571c21462815%3A0x7f2af0386b1de04f!2sInfinium%20Sky%209!5e0!3m2!1sen!2sin!4v1730957435713!5m2!1sen!2sin"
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
