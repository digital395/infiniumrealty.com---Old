import Image from "next/image";

export default function () {
  return (
    <section id="location" className="w-full flex flex-col py-4 gap-8">
      <h4 className="subheading w-full text-center">Location Advantages</h4>
        

<div className="px-8 py-8">
  <ul className="mx-auto flex w-fit max-w-5xl list-none flex-col gap-4 text-left">
    <li className="flex items-start gap-4">
      <span className="gold-text shrink-0 text-4xl leading-none">*</span>
      <p>
        <strong>Strategic Location:</strong> Located at Kaikolapalayam,
        Vellanaipatti, Annur Taluk, Coimbatore – Off Avinashi Road.
      </p>
    </li>

    <li className="flex items-start gap-4">
      <span className="gold-text shrink-0 text-4xl leading-none">*</span>
      <p>
        <strong>Airport Connectivity:</strong> Approximately 9 km from
        Coimbatore International Airport.
      </p>
    </li>

    <li className="flex items-start gap-4">
      <span className="gold-text shrink-0 text-4xl leading-none">*</span>
      <p>
        <strong>Easy Road Access:</strong> Approximately 5–6 km from Avinashi
        Road (NH 544) via Neelambur.
      </p>
    </li>

    <li className="flex items-start gap-4">
      <span className="gold-text shrink-0 text-4xl leading-none">*</span>
      <p>
        <strong>IT & Business Hubs:</strong> Convenient access to Kalapatti IT
        corridor, SVB Tech Park, Bosch / Global Tech Park and IT hubs around
        Peelamedu and Vilankurichi.
      </p>
    </li>

    <li className="flex items-start gap-4">
      <span className="gold-text shrink-0 text-4xl leading-none">*</span>
      <p>
        <strong>Proximity to Kalapatti:</strong> Approximately 5 km from
        Kalapatti.
      </p>
    </li>

    <li className="flex items-start gap-4">
      <span className="gold-text shrink-0 text-4xl leading-none">*</span>
      <p>
        <strong>Rail Connectivity:</strong> Approximately 18 km from Coimbatore
        Railway Junction.
      </p>
    </li>

    <li className="flex items-start gap-4">
      <span className="gold-text shrink-0 text-4xl leading-none">*</span>
      <p>
        <strong>Connected Neighbourhood:</strong> Access to key employment,
        educational, healthcare and commercial destinations across Coimbatore.
      </p>
    </li>
  </ul>
</div>
      <div className="relative w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.8204562968735!2d77.0534824!3d11.071648800000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f9c1b0dc8787%3A0xee465f0e785c86!2sInfinium%20Harmony!5e1!3m2!1sen!2sin!4v1793438234202!5m2!1sen!2sin"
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
