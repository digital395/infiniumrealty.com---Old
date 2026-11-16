import Image from "next/image";
import axios from "axios";
import { useRouter } from "next/router";
import { useCallback, useEffect, useState } from "react";

function QueryForm({ onSuccess, showBG = true }) {
  const [name, setName] = useState("");
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [source, setSource] = useState("");
  const [campaign, setCampaign] = useState("");
  const [medium, setMedium] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isWhatsApp, setIsWhatsApp] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitForm = useCallback(async () => {
    if (!isWhatsApp) {
      setError("Please select the consent checkbox before submitting.");
      setSuccess("");
      return;
    }
    if (!name.trim()) {
      setError("Please enter your name.");
      setSuccess("");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      setError("Please enter a valid 10-digit phone number.");
      setSuccess("");
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      setSuccess("");
      return;
    }
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setError("");
    setSuccess("");

    let submittedSuccessfully = false;

    try {
      const res = await axios.post("/api/leads", {
        name,
        email,
        phone,
        message,
        source,
        campaign,
        medium,
        page: router.pathname,
      });

      if (res.data.error) {
        setError(res.data.message);
        setSuccess("");
      } else {
        setSuccess(
          "Thank you! Someone from our team will get in touch with you soon.",
        );
        setError("");

        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
        submittedSuccessfully = true;
      }
    } catch (e) {
      setSuccess("");
      setError(e.response?.data?.message || "Server error");
    } finally {
      setIsSubmitting(false);
    }

    if (submittedSuccessfully && onSuccess) {
      onSuccess();
    }
  }, [
    name,
    email,
    phone,
    message,
    source,
    campaign,
    medium,
    isWhatsApp,
    isSubmitting,
    router,
    onSuccess,
  ]);
  useEffect(() => {
    setSource(router.query.utm_source);
    setMedium(router.query.utm_medium);
    setCampaign(router.query.utm_campaign);
  }, [router.query]);
  return (
    <section
      id="enquire-now"
      className={`${showBG ? "bg-blue" : ""} text-white pt-14`}
    >
      <div className="m-0 w-full">
        <div className="flex flex-col gap-6 items-center justify-center container mx-auto pb-14">
          <div className="text-sm uppercase text-gray-50">Quick Contact</div>
          <h3 className="text-xl text-center capitalize w-full px-12 lg:px-0 lg:w-1/3">
            we would love to connect...
          </h3>
          <div className="form-group grid lg:grid-cols-3 gap-8 w-full lg:w-2/3 lg:items-center lg:justify-center px-10">
            <span
              className={`text-red-400 lg:col-span-3 text-center ${error === "" ? "hidden" : "block"}`}
            >
              {error}
            </span>
            <span
              className={`text-cyan-100 lg:col-span-3 text-center ${success === "" ? "hidden" : "block"}`}
            >
              {success}
            </span>
            <input
              type="text"
              placeholder="Name"
              className="h-12 p-3 text-black rounded-md"
              value={name}
              onChange={(e) => {
                const value = e.target.value.replace(/[^a-zA-Z\s]/g, "");
                setName(value);
              }}
            />
            <input
              type="text"
              placeholder="Email"
              className="h-12 p-3  text-black rounded-md"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="tel"
              placeholder="Phone"
              className="h-12 p-3 text-black rounded-md"
              value={phone}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "").slice(0, 10);
                setPhone(value);
              }}
              inputMode="numeric"
              pattern="[0-9]{10}"
              maxLength={10}
            />
            <textarea
              placeholder="Message"
              className="h-42 p-3 lg:col-span-3 text-black rounded-md"
              onChange={(e) => setMessage(e.target.value)}
              value={message}
            ></textarea>
          </div>
          <div className="px-10 md:px-0 lg:col-span-3 space-y-3">
            <label className="flex items-start gap-2 text-l text-white cursor-pointer">
              <input
                type="checkbox"
                checked={isWhatsApp}
                onChange={(e) => {
                  setIsWhatsApp(e.target.checked);
                  setError("");
                }}
                disabled={isSubmitting}
                className="mt-1"
              />
              <span>
                I hereby consent to receive RCS messages and other business
                communications from Infinium Developers in relation to my
                enquiry, products, services, offers, and updates.
              </span>
            </label>
          </div>
          <p className="text-base text-gray-500 px-10 md:px-0 md:max-w-3xl text-start md:text-center">
            I authorise Infinium Developers & its representatives to contact me
            with updates and notifications via Email/ SMS/ WhatsApp/ Call. This
            will override DND/NDNC.
          </p>
          <button
            type="button"
            className={`primary-btn px-6 py-2 rounded-md ${
              !isWhatsApp || isSubmitting ? "opacity-50 cursor-not-allowed" : ""
            }`}
            onClick={submitForm}
            disabled={!isWhatsApp || isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
        </div>
      </div>
      {showBG && (
        <div className="w-full relative h-[15px] lg:h-[74px] p-0 m-0">
          <Image
            src="/images/building-bg.png"
            fill={true}
            className="object-contain"
          />
        </div>
      )}
    </section>
  );
}

export default QueryForm;
