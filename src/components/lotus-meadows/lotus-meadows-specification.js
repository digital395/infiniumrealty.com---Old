export default function () {
  function onHeadClick(e) {
    document.querySelector(".tb-heading.selected").classList.remove("selected");
    e.target.parentNode.classList.add("selected");
  }

  return (
    <div>
      <section
        id="spec-table"
        className="container mx-auto lg:w-2/3 grid items-stretch justify-stretch gap-6 px-4 py-12"
      >
        <h4 className="subheading w-full text-center">Villa Specifications</h4>
        <div
          className="tb-heading w-full grid grid-cols-2 gap-px justify-center selected"
          onClick={onHeadClick}
        >
          <div className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm">
            STRUCTURE
          </div>
          <div className="">Floors </div>
          <div className="">Ground + 1st floor</div>
          <div className="">Structure system</div>
          <div className="">
            RCC Framed Structure – Earthquake resistant (seismic compliant –
            Zone 3)
          </div>
          <div className="">Masonry</div>
          <div className="">
            200mm external walls & 100mm internal walls with solid blocks
          </div>
          <div className="">Floor to Floor Height</div>
          <div className="">3150 mm</div>
          <div className="">ATT</div>
          <div className="">Anti-termite treatment will be provided</div>
        </div>
        <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
          <div
            className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
            onClick={onHeadClick}
          >
            FLOOR FINISHES
          </div>
          <div className="">Living & Dining</div>
          <div className="">Premium range 1800mm x 1200mm vitrified tiles</div>
          <div className="">Bedrooms & Kitchen</div>
          <div className="">Premium range 1200mm x 600mm vitrified tiles</div>
          <div className="">Outdoor Deck Area</div>
          <div className="">Wood finish deck tiles</div>
          <div className="">Balconies, Toilets & Utility</div>
          <div className="">Anti-skid tiles</div>
          <div className="">Car Park</div>
          <div className="">Durable parking tiles</div>
          <div className="">Open Terrace</div>
          <div className="">Weather resistant pressed clay tiles</div>
        </div>

        <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
          <div
            className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
            onClick={onHeadClick}
          >
            WALL & CEILING FINISHES
          </div>
          <div className="">Internal Walls & Ceilings</div>
          <div className="">
            2 coats of putty, 1 coat of primer & 2 coats of premium emulsion
            paint
          </div>
          <div className="">Exterior & Elevation</div>
          <div className="">Weather resistant texture finish</div>
          <div className="">Bathrooms</div>
          <div className="">Wall dado – upto 2100mm from FFL</div>
        </div>

        <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
          <div
            className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
            onClick={onHeadClick}
          >
            KITCHEN
          </div>

          <div className="">Electrical Provision </div>
          <div className="">
            For mixer / grinder, refrigerator, chimney, hob and oven
          </div>
          <div className="">Others</div>
          <div className="">
            Open kitchen only walls & electrical/plumbing provisions
          </div>
        </div>
        <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
          <div
            className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
            onClick={onHeadClick}
          >
            UTILITY
          </div>
          <div className="">Sink Area</div>
          <div className="">
            Polished granite slab with wall dado, SS sink with drain board and
            sink faucet of reputed brands
          </div>
          <div className="">Electrical Provision</div>
          <div className="">
            For dishwasher, RO purifier and washing machine
          </div>
          <div className="">Plumbing Provision</div>
          <div className="">
            For sink faucet, dish washer, RO purifier and washing machine
          </div>
        </div>
        <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
          <div
            className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
            onClick={onHeadClick}
          >
            STAIRCASE
          </div>
          <div className="">Staircase</div>
          <div className="">Granite flooring, MS handrails with wooden top</div>
        </div>
        <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
          <div
            className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
            onClick={onHeadClick}
          >
            BATHROOM
          </div>
          <div className="">CP & Sanitary Fixtures</div>
          <div className="">
            Premium brands – American Standard / Jaquar / equivalent
          </div>
          <div className="">Master Bathroom</div>
          <div className="">Rain shower, countertop washbasin</div>
          <div className="">Cistern</div>
          <div className="">GEBERIT Tanks & Concealed Cisterns</div>
        </div>
        <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
          <div
            className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
            onClick={onHeadClick}
          >
            DOORS
          </div>
          <div className="">Main Door</div>
          <div className="">
            Teak wood frame with designer veneer shutter. Secure digital door
            lock with 4 operation modes
          </div>
          <div className="">Bedroom Doors</div>
          <div className="">
            Seasoned wood frame with designer shutters. Yale / equivalent door
            hardware
          </div>
          <div className="">Bathroom Doors</div>
          <div className="">Water proof doors</div>
          <div className="">External Doors</div>
          <div className="">Weather proof & secure doors</div>
        </div>
        <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
          <div
            className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
            onClick={onHeadClick}
          >
            WINDOWS & FRENCH DOORS
          </div>
          <div className="">Windows</div>
          <div className="">UPVC windows</div>
          <div className="">French Doors</div>
          <div className=""> UPVC frame & shutters</div>
          <div className="">Ventilators</div>
          <div className="">UPVC with louvered glass panes</div>
        </div>
        <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
          <div
            className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
            onClick={onHeadClick}
          >
            ELECTRICAL FIXTURES & FITTINGS
          </div>
          <div className="">Power Supply</div>
          <div className="">3 phase power supply</div>
          <div className="">Safety Devices</div>
          <div className="">MCB, ELCB & DB (ABB / Legrand or equivalent)</div>
          <div className="">Cables / Wires</div>
          <div className="">
            Fire retardant low smoke (FRLS) Copper wires – Polycab / Havells /
            equivalent brands
          </div>
          <div className="">Switches & Sockets</div>
          <div className="">APP / legrand / equivalent</div>
          <div className="">Air Conditioner Points</div>
          <div className="">
            Split AC electrical points for living & bedrooms
          </div>
          <div className="">DTH / TV Points</div>
          <div className="">DTH point in living & master bedroom</div>
          <div>Power Backup</div>
          <div>UPS provision will be provided</div>
        </div>
        <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
          <div
            className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
            onClick={onHeadClick}
          >
            ADDITIONAL FEATURES
          </div>
          <div className="">Internet Fiber to Home</div>
          <div className="">Provision in living room</div>
          <div className="">External Gas Provision</div>
          <div className="">
            Piped Gas – External gas storage with concealed pipe line into
            kitchen
          </div>
          <div className="">Solar Water Heater</div>
          <div className=""> Solar water heater for all villas (100L)</div>
          <div className="">Landscaping</div>
          <div className="">External hard / soft landscaping</div>
        </div>
      </section>
      <section
        id="spec-table"
        className="container mx-auto lg:w-2/3 grid items-stretch justify-stretch gap-6 px-4 py-12"
      >
        <h4 className="subheading w-full text-center">
          Apartment Specifications
        </h4>
        <div
          className="tb-heading w-full grid grid-cols-2 gap-px justify-center selected"
          onClick={onHeadClick}
        >
          <div className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm">
            STRUCTURE
          </div>
          <div className="">Floors </div>
          <div className="">Stilt + 5 floors</div>
          <div className="">Structure System</div>
          <div className="">
            RCC Framed Structure – Earthquake resistant (Seismic compliant –
            Zone 3)
          </div>
          <div className="">Masonry</div>
          <div className="">
            200mm external walls & 100mm internal walls with AAC blocks
          </div>
          <div className="">Floor to Floor Height</div>
          <div className="">3000mm</div>
          <div className="">ATT</div>
          <div className=""> Anti-Termite Treatment Will be provided</div>
        </div>
        <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
          <div
            className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
            onClick={onHeadClick}
          >
            FLOOR FINISHES
          </div>
          <div className="">Living, Dining, Kitchen & Bedrooms</div>
          <div className="">Premium range 1200mm x 600mm vitrified tiles</div>
          <div className="">Toilets, Balcony & Utility</div>
          <div className="">Anti-skid tiles</div>
          <div className="">Common Areas / Corridor</div>
          <div className="">Granite & anti-skid tiles</div>
          <div className="">Staircase</div>
          <div className="">Granite flooring with MS handrails</div>
          <div className="">Terrace</div>
          <div className="">Weather resistant pressed clay tile</div>
        </div>

        <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
          <div
            className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
            onClick={onHeadClick}
          >
            WALL & CEILING FINISHES
          </div>
          <div className="">Internal Walls & Ceiling</div>
          <div className="">
            2 coats of putty, 1 coat of primer & 2 coats of premium emulsion
            paint
          </div>
          <div className="">Exterior & Elevation</div>
          <div className="">Weather resistant texture finish</div>
        </div>

        <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
          <div
            className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
            onClick={onHeadClick}
          >
            KITCHEN
          </div>
          <div className="">Electrical Provision </div>
          <div className="">
            For mixer/grinder, refrigerator, chimney, hob and oven
          </div>
          <div className="">Others</div>
          <div className="">
            Open kitchen only walls & electrical/plumbing provisions
          </div>
        </div>
        <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
          <div
            className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
            onClick={onHeadClick}
          >
            UTILITY
          </div>
          <div className="">Sink Area</div>
          <div className="">
            Polished granite slab with wall dado, SS sink with drain board and
            sink faucet of reputed brands
          </div>
          <div className="">Electrical Provision</div>
          <div className="">
            For dishwasher, RO purifier, and washing machine
          </div>
          <div className="">Plumbing Provision</div>
          <div className="">
            For sink faucet, dish washer, RO purifier and washing machine
          </div>
        </div>
        <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
          <div
            className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
            onClick={onHeadClick}
          >
            BATHROOM
          </div>
          <div className="">Sanitary Fixtures & CP Fittings</div>
          <div className="">
            Premium brands – Jaquar / American Standard / Equivalent
          </div>
          <div className="">Inner Pipelines</div>
          <div className="">
            <li>Concealed CPVC pipe lines</li>
            <li>UPVC for other plumbing lines</li>
            <li>PVC line for underground drainage</li>
          </div>
          <div className="">Wall Dado</div>
          <div className="">Up to 2100mm from finished floor level</div>
          <div className="">Others</div>
          <div className="">Geyser and exhaust provisions</div>
        </div>
        <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
          <div
            className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
            onClick={onHeadClick}
          >
            DOORS
          </div>
          <div className="">Main Door</div>
          <div className="">
            Teak wood frame with designer veneer shutter. Secure digital door
            lock with 4 operation modes
          </div>
          <div className="">Bedroom Doors</div>
          <div className="">Seasoned wood frame with designer shutters</div>
          <div className="">Bathroom Doors</div>
          <div className="">Waterproof doors</div>
        </div>
        <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
          <div
            className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
            onClick={onHeadClick}
          >
            WINDOWS & FRENCH DOORS
          </div>
          <div className="">Windows</div>
          <div className="">UPVC windows with toughened glass</div>
          <div className="">French Doors</div>
          <div className="">UPVC frame & shutters with toughened glass</div>
          <div className="">Ventilators</div>
          <div className="">UPVC frames with louvered glass panes</div>
        </div>
        <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
          <div
            className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
            onClick={onHeadClick}
          >
            ELECTRICAL FIXTURES & FITTINGS
          </div>
          <div className="">Power Supply</div>
          <div className="">3 phase power supply</div>
          <div className="">Safety Devices</div>
          <div className="">MCB, ELCB & DB (ABB / Legrand or equivalent)</div>
          <div className="">Cables / Wires</div>
          <div className="">
            Fire Retardant Low Smoke (FRLS) copper wires – Polycab / Havells /
            equivalent
          </div>
          <div className="">Switches & Sockets</div>
          <div className="">ABB / Legrand / equivalent </div>
          <div className="">Air Conditioner</div>
          <div className="">
            Split AC electrical points for living & bedrooms
          </div>
          <div className="">DTH / TV Points</div>
          <div className="">DTH point in living & master bedroom</div>
          <div className="">Power Backup</div>
          <div className="">Complete power backup for lighting & fans</div>
        </div>

        <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
          <div
            className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
            onClick={onHeadClick}
          >
            ADDITIONAL FEATURES
          </div>
          <div className="">Internet Fiber to Home</div>
          <div className="">Provision in living room</div>
          <div className="">Drinking Water</div>
          <div className="">Water treatment plant provided</div>
          <div className="">Sewage Treatment </div>
          <div className="">Sewage Treatment Plant with ultra filters </div>
          <div className="">Safety & Security</div>
          <div className="">
            <li>24x7 surveillance with CCTV in all common areas</li>
            <li>Automated secure boom barriers with tag/App-based controls</li>
            <li>Secure site compound with gate</li>
          </div>
          <div className="">Driveway</div>
          <div className="">Interlocking paver blocks</div>
          <div className="">Power Back-up</div>
          <div className="">100% power backup for all common areas</div>
          <div className="">Lifts</div>
          <div className="">Automatic lifts – Johnson / equivalent</div>
        </div>
      </section>
    </div>
  );
}
