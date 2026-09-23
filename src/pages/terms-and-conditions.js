import Head from "next/head";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function TermsAndConditions() {
  return (
    <>
      <Head>
        <title>Terms & Conditions | Infinium Developers</title>
        <meta
          name="description"
          content="Terms & Conditions for Infinium Developers."
        />
      </Head>

 <Header isSticky={0} />
      <main className="terms-page">
        {/* Hero */}
        <section className="terms-hero">
          <div className="terms-container">
            <span className="terms-label">LEGAL</span>
            <h1>Terms & Conditions</h1>
            <p>
              Please read these Terms & Conditions carefully before using the
              Infinium Developers website.
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="terms-content">
          <div className="terms-container">
            <div className="terms-intro">
              <p>
                Welcome to the website of Infinium Developers ("Infinium",
                "we", "us", or "our"). By accessing or using{" "}
             <a href="https://infiniumrealty.com/">  <strong>https://infiniumrealty.com/</strong></a>  ("Website"), you
                agree to be bound by these Terms & Conditions ("Terms"). If
                you do not agree with any part of these Terms, please do not
                use the Website.
              </p>
            </div>

            <div className="terms-section">
              <h2>1. About the Website</h2>

              <p>
                The Website is intended to provide general information about
                Infinium Developers, its residential projects, properties,
                services, developments, amenities, offers, news, blogs and
                other related information.
              </p>

              <p>
                The information provided on the Website is for general
                informational and promotional purposes and does not constitute
                an offer, invitation, commitment, guarantee or contractual
                representation unless expressly stated otherwise in a duly
                executed written agreement.
              </p>
            </div>

            <div className="terms-section">
              <h2>2. Property and Project Information</h2>

              <p>
                While Infinium makes reasonable efforts to ensure that the
                information published on the Website is accurate and current,
                project-related information may change from time to time.
              </p>

              <p>Details including, but not limited to:</p>

              <ul>
                <li>Project specifications</li>
                <li>Floor plans and layouts</li>
                <li>Carpet area, built-up area or saleable area</li>
                <li>Prices and payment plans</li>
                <li>Availability</li>
                <li>Amenities and facilities</li>
                <li>Project timelines</li>
                <li>Photographs, illustrations and renderings</li>
                <li>Location and connectivity information</li>
                <li>Offers, schemes and promotional benefits</li>
              </ul>

              <p>
                may be modified, updated, withdrawn or discontinued without
                prior notice.
              </p>

              <p>
                Actual specifications, dimensions, finishes, amenities and
                other features may vary from the artistic impressions,
                photographs, illustrations, renders or information displayed
                on the Website.
              </p>

              <p>
                Prospective customers are advised to independently verify all
                project details, approvals, statutory registrations,
                specifications, pricing, availability and applicable terms
                with Infinium's authorised representatives before making any
                booking, investment or other commitment.
              </p>
            </div>

            <div className="terms-section">
              <h2>3. Prices and Offers</h2>

              <p>
                Any prices, discounts, promotional offers, payment plans or
                other commercial information displayed on the Website are
                subject to change without prior notice.
              </p>

              <p>
                Unless specifically stated otherwise, prices displayed on the
                Website may not include applicable taxes, registration charges,
                stamp duty, maintenance charges, infrastructure charges,
                legal expenses or other applicable costs.
              </p>

              <p>
                All offers and promotional schemes are subject to their
                respective terms and conditions, availability and applicable
                statutory requirements.
              </p>

              <p>
                The display of any offer or price on the Website shall not be
                construed as a guarantee that the particular property or unit
                will remain available at that price.
              </p>
            </div>

            <div className="terms-section">
              <h2>4. Project Approvals and Statutory Information</h2>

              <p>
                Project approvals, registrations, permissions and statutory
                information, wherever applicable, are provided for reference
                purposes.
              </p>

              <p>
                Customers should verify the relevant approvals and
                registrations from the appropriate statutory authorities and
                official project documentation before entering into any
                transaction.
              </p>

              <p>
                Where applicable, RERA registration details and other
                statutory disclosures shall be governed by the applicable laws
                and regulations.
              </p>
            </div>

            <div className="terms-section">
              <h2>5. Website Content</h2>

              <p>
                All content available on the Website, including text,
                photographs, images, graphics, videos, illustrations, project
                plans, logos, trademarks, designs, icons and other materials,
                is provided for general information and promotional purposes.
              </p>

              <p>
                We make reasonable efforts to maintain the Website and keep
                its content updated. However, we do not warrant that all
                information will always be complete, accurate, current or
                error-free.
              </p>

              <p>
                We reserve the right to modify, update, suspend or discontinue
                any portion of the Website or its content at any time without
                prior notice.
              </p>
            </div>

            <div className="terms-section">
              <h2>6. Intellectual Property Rights</h2>

              <p>
                All intellectual property appearing on the Website, including
                but not limited to the Infinium name, logos, trademarks,
                photographs, graphics, text, designs, videos, project
                materials and other content, belongs to Infinium Developers or
                its respective licensors, unless otherwise stated.
              </p>

              <p>
                You may access and use the Website for personal and
                non-commercial purposes only.
              </p>

              <p>
                You may not, without prior written permission from Infinium:
              </p>

              <ul>
                <li>Copy, reproduce or republish Website content</li>
                <li>
                  Modify or create derivative works from Website content
                </li>
                <li>
                  Distribute, sell or commercially exploit Website content
                </li>
                <li>Use Infinium's trademarks or logos</li>
                <li>
                  Download or reproduce project images, plans or marketing
                  materials for commercial purposes
                </li>
                <li>
                  Use Website content in a manner that may mislead or
                  misrepresent Infinium or its projects
                </li>
              </ul>
            </div>

            <div className="terms-section">
              <h2>7. Enquiry and Contact Forms</h2>

              <p>
                When you submit an enquiry through the Website, you agree to
                provide accurate and complete information.
              </p>

              <p>
                By submitting your details, you consent to being contacted by
                Infinium Developers or its authorised representatives regarding
                your enquiry, projects, properties, offers, services and
                related communications through channels including:
              </p>

              <ul>
                <li>Telephone calls</li>
                <li>SMS</li>
                <li>Email</li>
                <li>WhatsApp</li>
                <li>Other electronic communication channels</li>
              </ul>

              <p>
                Your consent may apply even if your telephone number is
                registered under DND/NDNC, subject to applicable law and your
                rights under applicable regulations.
              </p>

              <p>
                For further details regarding the collection and use of
                personal information, please refer to our Privacy Policy.
              </p>
            </div>

            <div className="terms-section">
              <h2>8. Third-Party Links</h2>

              <p>
                The Website may contain links to third-party websites,
                platforms or services for convenience or informational
                purposes.
              </p>

              <p>
                Infinium does not control or endorse such third-party websites
                and is not responsible for their content, availability,
                privacy practices, security or terms of use.
              </p>

              <p>
                Your use of any third-party website is subject to the terms and
                policies applicable to that website.
              </p>
            </div>

            <div className="terms-section">
              <h2>9. User Conduct</h2>

              <p>You agree not to use the Website:</p>

              <ul>
                <li>For any unlawful or fraudulent purpose</li>
                <li>
                  To provide false, misleading or inaccurate information
                </li>
                <li>To interfere with the Website or its functionality</li>
                <li>
                  To attempt unauthorised access to any part of the Website or
                  its systems
                </li>
                <li>
                  To introduce viruses, malware or other harmful material
                </li>
                <li>To copy or misuse Website content</li>
                <li>
                  To engage in activities that may damage the reputation,
                  rights or interests of Infinium or any third party
                </li>
                <li>In violation of any applicable law or regulation</li>
              </ul>
            </div>

            <div className="terms-section">
              <h2>10. Disclaimer</h2>

              <p>
                The Website and its content are provided on an "as is" and "as
                available" basis, to the extent permitted by applicable law.
              </p>

              <p>Infinium does not guarantee that:</p>

              <ul>
                <li>The Website will always be available or uninterrupted</li>
                <li>
                  The Website will be free from errors or technical issues
                </li>
                <li>
                  All information will always be accurate, complete or current
                </li>
                <li>
                  The Website will be free from viruses or other harmful
                  components
                </li>
              </ul>

              <p>
                Images, illustrations, renders and other visual representations
                of projects may be artistic impressions and may not represent
                the final appearance of the project.
              </p>

              <p>
                Actual project specifications, finishes, landscaping, amenities
                and other features may vary.
              </p>
            </div>

            <div className="terms-section">
              <h2>11. Limitation of Liability</h2>

              <p>
                To the maximum extent permitted by applicable law, Infinium
                Developers shall not be liable for any direct, indirect,
                incidental, consequential or other loss arising from or in
                connection with:
              </p>

              <ul>
                <li>Your use of or inability to use the Website</li>
                <li>Reliance on information published on the Website</li>
                <li>Changes to project information, pricing or availability</li>
                <li>Temporary Website interruptions or technical issues</li>
                <li>
                  Third-party websites or services accessed through the
                  Website
                </li>
                <li>
                  Any unauthorised access to or alteration of information
                  transmitted through the Website
                </li>
              </ul>

              <p>
                Nothing in these Terms shall exclude or limit any liability
                that cannot lawfully be excluded or limited under applicable
                law.
              </p>
            </div>

            <div className="terms-section">
              <h2>12. No Contractual Commitment</h2>

              <p>
                Information available on this Website should not be treated as
                creating any contractual obligation between Infinium Developers
                and a prospective customer.
              </p>

              <p>
                Any purchase, booking, allotment, sale, construction or other
                transaction shall be governed by the applicable application
                form, allotment letter, agreement for sale, sale deed and/or
                other legally executed documents.
              </p>

              <p>
                In the event of any inconsistency between information displayed
                on the Website and the executed contractual documents, the
                terms of the applicable executed documents shall prevail,
                subject to applicable law.
              </p>
            </div>

            <div className="terms-section">
              <h2>13. Availability of Properties</h2>

              <p>Property availability is subject to change without notice.</p>

              <p>
                Submitting an enquiry or requesting information through the
                Website does not constitute a booking, reservation, allotment
                or confirmation of any property.
              </p>

              <p>
                A property shall be considered booked or allotted only upon
                completion of the applicable formalities and receipt of the
                required documentation and payments, as specified by Infinium.
              </p>
            </div>

            <div className="terms-section">
              <h2>14. Privacy</h2>

              <p>
                Your use of the Website is also subject to our Privacy Policy,
                which explains how we collect, use, process and protect
                personal information submitted through the Website.
              </p>

              <p>
                You can review our Privacy Policy on the Website.
              </p>
            </div>

            <div className="terms-section">
              <h2>15. Cookies and Tracking Technologies</h2>

              <p>
                The Website may use cookies and similar technologies to improve
                functionality, analyse Website usage, understand user
                preferences and enhance the user experience.
              </p>

              <p>
                Your use of cookies may also be governed by our Privacy Policy
                and applicable browser settings.
              </p>
            </div>

            <div className="terms-section">
              <h2>16. Changes to These Terms</h2>

              <p>
                Infinium Developers reserves the right to modify or update
                these Terms & Conditions at any time.
              </p>

              <p>
                Changes will become effective when the revised Terms are
                published on the Website, unless otherwise specified.
              </p>

              <p>
                We encourage you to review this page periodically to remain
                informed about the applicable Terms.
              </p>
            </div>

            <div className="terms-section">
              <h2>17. Governing Law and Jurisdiction</h2>

              <p>
                These Terms shall be governed by and interpreted in accordance
                with the laws of India.
              </p>

              <p>
                Subject to applicable laws and regulations, courts having
                jurisdiction over Coimbatore, Tamil Nadu shall have
                jurisdiction over disputes arising out of or relating to the
                use of this Website.
              </p>
            </div>

            <div className="terms-section contact-section">
              <h2>18. Contact Us</h2>

              <p>
                If you have any questions regarding these Terms & Conditions,
                you may contact us at:
              </p>

              <div className="contact-box">
                <h3>Infinium Developers</h3>

                <p>
                  No. 1733/1, 2nd Floor, Trichy Road,
                  <br />
                  Olympus, Ramanathapuram,
                  <br />
                  Coimbatore – 641045,
                  <br />
                  Tamil Nadu, India
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:sales@infiniumrealty.com">
                    sales@infiniumrealty.com
                  </a>
                </p>

                <p>
                  <strong>Phone:</strong>{" "}
                  <a href="tel:+919787010000">+91-97870-10000</a>
                  {" / "}
                  <a href="tel:04223524400">0422-3524400</a>
                </p>
              </div>
            </div>

            <div className="terms-agreement">
              <p>
                By accessing and using this Website, you acknowledge that you
                have read, understood and agreed to these Terms & Conditions.
              </p>
            </div>
          </div>
        </section>
      </main>
 <Footer />
      <style jsx>{`
        .terms-page {
          background: #ffffff;
          color: #222222;
          min-height: 100vh;
        }

        .terms-container {
          width: min(1180px, calc(100% - 40px));
          margin: 0 auto;
        }

        /* Hero */
        .terms-hero {
          position: relative;
          padding: 40px 0 40px;
          background: #f5f5f3;
          border-bottom: 1px solid #e5e5e5;
          overflow: hidden;
        }

        .terms-hero::after {
          content: "";
          position: absolute;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          background: rgba(0, 0, 0, 0.035);
          right: -100px;
          top: -120px;
        }

        .terms-label {
          display: inline-block;
          margin-bottom: 18px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #777;
        }

        .terms-hero h1 {
          position: relative;
          z-index: 1;
          margin: 0;
          font-size: clamp(42px, 6vw, 72px);
          line-height: 1.05;
          font-weight: 600;
          letter-spacing: -2px;
          color: #171717;
        }

        .terms-hero p {
          position: relative;
          z-index: 1;
          max-width: 680px;
          margin: 24px 0 0;
          font-size: 18px;
          line-height: 1.7;
          color: #666;
        }

        /* Content */
        .terms-content {
          padding: 80px 0 100px;
        }

        .terms-intro {
          padding: 28px 32px;
          margin-bottom: 55px;
          border-left: 3px solid #171717;
          background: #f8f8f8;
        }

        .terms-intro p {
          margin: 0;
          font-size: 17px;
          line-height: 1.8;
          color: #444;
        }

        .terms-section {
          max-width: 950px;
          margin-bottom: 52px;
        }

        .terms-section h2 {
          margin: 0 0 20px;
          font-size: 27px;
          line-height: 1.3;
          font-weight: 600;
          color: #171717;
        }

        .terms-section p {
          margin: 0 0 16px;
          font-size: 16px;
          line-height: 1.85;
          color: #555;
        }

        .terms-section ul {
          margin: 10px 0 20px;
          padding-left: 24px;
        }

        .terms-section li {
          margin-bottom: 10px;
          font-size: 16px;
          line-height: 1.7;
          color: #555;
        }

        .terms-section li::marker {
          color: #888;
        }

        .contact-section {
          margin-top: 65px;
        }

        .contact-box {
          margin-top: 25px;
          padding: 30px;
          background: #f7f7f7;
          border: 1px solid #e6e6e6;
          border-radius: 4px;
        }

        .contact-box h3 {
          margin: 0 0 18px;
          font-size: 22px;
          color: #171717;
        }

        .contact-box p {
          margin-bottom: 10px;
        }

        .contact-box a {
          color: inherit;
          text-decoration: none;
          transition: opacity 0.2s ease;
        }

        .contact-box a:hover {
          opacity: 0.6;
        }

        .terms-agreement {
          max-width: 950px;
          margin-top: 70px;
          padding-top: 30px;
          border-top: 1px solid #dedede;
        }

        .terms-agreement p {
          margin: 0;
          font-size: 15px;
          line-height: 1.8;
          color: #666;
          font-weight: 500;
        }

        /* Tablet */
        @media (max-width: 768px) {
          .terms-container {
            width: min(100% - 30px, 1180px);
          }

          .terms-hero {
            padding: 75px 0 65px;
          }

          .terms-hero h1 {
            letter-spacing: -1px;
          }

          .terms-hero p {
            font-size: 16px;
          }

          .terms-content {
            padding: 55px 0 70px;
          }

          .terms-intro {
            padding: 22px;
            margin-bottom: 40px;
          }

          .terms-intro p {
            font-size: 15px;
          }

          .terms-section {
            margin-bottom: 42px;
          }

          .terms-section h2 {
            font-size: 23px;
          }

          .terms-section p,
          .terms-section li {
            font-size: 15px;
          }

          .contact-section {
            margin-top: 45px;
          }
        }

        /* Mobile */
        @media (max-width: 480px) {
          .terms-container {
            width: calc(100% - 24px);
          }

          .terms-hero {
            padding: 60px 0 50px;
          }

          .terms-label {
            font-size: 10px;
            letter-spacing: 1.5px;
          }

          .terms-hero h1 {
            font-size: 40px;
          }

          .terms-hero p {
            margin-top: 18px;
            font-size: 15px;
            line-height: 1.6;
          }

          .terms-content {
            padding: 45px 0 55px;
          }

          .terms-intro {
            padding: 18px;
            margin-bottom: 35px;
          }

          .terms-section {
            margin-bottom: 38px;
          }

          .terms-section h2 {
            margin-bottom: 15px;
            font-size: 21px;
          }

          .terms-section p,
          .terms-section li {
            font-size: 14px;
            line-height: 1.75;
          }

          .terms-section ul {
            padding-left: 20px;
          }

          .contact-box {
            padding: 22px;
          }

          .contact-box h3 {
            font-size: 19px;
          }

          .terms-agreement {
            margin-top: 50px;
          }
        }
      `}</style>
    </>
  );
}