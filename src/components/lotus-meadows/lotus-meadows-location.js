import Image from "next/image";

export default function () {
  return (
    <section id="location" className="w-full flex flex-col py-4 gap-8">
      <h4 className="subheading w-full text-center">Location Advantages</h4>
      <div className="grid lg:grid-cols-2 gap-0">
        <div className="relative min-h-[300px] w-full col-span-1">
          <Image
            src="/images/projects/lotus-meadows/location.jpg"
            fill
            priority
            quality={100}
            className="object-contain"
          />
        </div>

        <div className="px-8 py-8">
          <ul className="flex list-none flex-col gap-4">
            <li className="flex items-start justify-start gap-4">
              <span className="text-4xl gold-text">*</span>
              <p>
                Located 2 km from CHIL IT Park off Sathy Main Road, within 3.7
                km from KGiSL, KCT Tech Park and Adithya Tech Park.
              </p>
            </li>
            <li className="flex items-start justify-start gap-4">
              <span className="text-4xl gold-text">*</span>
              <p>
                Close proximity to various educational institutions, hospitals,
                malls, and restaurants.
              </p>
            </li>
            <li className="flex items-start justify-start gap-4">
              <span className="text-4xl gold-text">*</span>
              <p>
                Coimbatore's reputed schools and colleges including Lisieux CMI
                Public School, Camford International School, K'sirs School, KCT
                College, KGiSL, SNS & PPG Institutions.
              </p>
            </li>
            <li className="flex items-start justify-start gap-4">
              <span className="text-4xl gold-text">*</span>
              <p>
                Coimbatore's reputed hospitals including KG Eye Hospital, Vimal
                Jyothi Hospital, Kumaran Hospital Center, Lotus Eye Hospital, KG
                Specialty Medical Centre, Surya Hospital.
              </p>
            </li>
            <li className="flex items-start justify-start gap-4">
              <span className="text-4xl gold-text">*</span>
              <p>Prozone Mall within 7 km drive.</p>
            </li>
            <li className="flex items-start justify-start gap-4">
              <span className="text-4xl gold-text">*</span>
              <p>
                Access to Sathy Main Road within a 4 km drive and access to
                Mettupalayam Main Road within 7 km drive.
              </p>
            </li>
            <li className="flex items-start justify-start gap-4">
              <span className="text-4xl gold-text">*</span>
              <p>4 km from proposed Saravanampatti Metro Station.</p>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3915.207211762496!2d76.9827986!3d11.0979289!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f7cd489f7353%3A0xc4b4439b9a84db70!2sInfinium%20Lotus%20Meadows!5e0!3m2!1sen!2sin!4v1752144951133!5m2!1sen!2sin"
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
