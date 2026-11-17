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
  <h4 className="subheading w-full text-center">Apartment Specifications</h4>

  {/* STRUCTURE */}
  <div
    className="tb-heading w-full grid grid-cols-2 gap-px justify-center selected"
    onClick={onHeadClick}
  >
    <div className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm">
      STRUCTURE
    </div>

    <div>Structural System</div>
    <div>
      RCC Framed Structure designed for seismic compliant (Zone 3)
    </div>

    <div>Masonry</div>
    <div>200mm for external walls & 100mm for internal walls</div>

    <div>Floor-Floor Height (incl. slab)</div>
    <div>Will be maintained at 2950 mm</div>

    <div>ATT</div>
    <div>Anti-termite treatment will be done</div>
  </div>

  {/* WALL FINISH */}
  <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      WALL FINISH
    </div>

    <div>Internal Walls</div>
    <div>
      Finished with 2 coats of putty, 1 coat of primer & 2 coats of Emulsion
    </div>

    <div>Ceiling</div>
    <div>
      Finished with 2 coats of putty, 1 coat of primer & 2 coats of Emulsion
    </div>

    <div>Exterior Walls</div>
    <div>
      Finished with 1 coat of primer and 2 coats of emulsion paint, with colour as per architect design
    </div>

    <div>Bathroom</div>
    <div>
      Glazed/Matte ceramic wall tile of size 1200 x 600mm for a height of
      2100mm & above false ceiling will be finished with a coat of primer
    </div>

    <div>Kitchen</div>
    <div>Open Kitchen</div>


  </div>

  {/* FLOOR FINISH */}
  <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      FLOOR FINISH
    </div>

    <div>Living, Dining, Bedrooms & Kitchen</div>
    <div>Vitrified tiles of size 1200mm x 600mm</div>

    <div>Bathroom</div>
    <div>Anti-skid ceramic tiles of size 600mm x 600mm</div>

    <div>Balcony / Utility</div>
    <div>Anti-skid ceramic tiles of size 200mm x 1200mm</div>

    <div>Private Open Terrace (if applicable)</div>
    <div>Pressed clay tile finish</div>

    <div>Corridor</div>
    <div>Vitrified tiles</div>
  </div>

  {/* KITCHEN, UTILITY & DINING */}
  <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      KITCHEN, UTILITY & DINING
    </div>

    <div>Kitchen / Utility </div>
    <div>Open kitchen/utility (plumbing and
electrical provision will be provided)</div>

    <div>Electrical Points</div>
    <div>
      For chimney, washing machine, dishwasher & water purifier
    </div>

    <div>CP Fittings</div>
    <div>Jaquar/equivalent</div>

    <div>Dining Washbasin</div>
    <div>
      Countertop wash basin
    </div>
  </div>

  {/* BALCONY */}

  {/* BATHROOMS */}
  <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      BATHROOMS
    </div>

    <div>Sanitary Fixture</div>
    <div>Jaquar/equivalent</div>

    <div>CP Fittings</div>
    <div>Jaquar/equivalent</div>

    <div>Bathrooms</div>
    <div>
      Wall-mounted WC with cistern, health faucet, single-lever diverter,
      overhead rain shower with a semi-pedestal wash basin
    </div>
  </div>

  {/* JOINERY */}
  <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      JOINERY
    </div>

    <div>Main Door</div>
    <div>
      Teakwood frame with veneer polished shutter of size 1050 x 2100 mm
      with digital lock (Keycard/fingerprint/PIN access)
    </div>

    <div>Bedroom Doors</div>
    <div>
      Good quality wooden frame with laminated door of size 900 x 2100mm
    </div>

    <div>Bathroom Doors</div>
    <div>
      Good-quality WPC frame with laminated door of size 750 x 2100 mm
    </div>
  </div>

  {/* WINDOWS */}
  <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      WINDOWS
    </div>

    <div>Windows</div>
    <div>
      UPVC / aluminium sliding windows, plain glass and grills
    </div>

    <div>French Doors</div>
    <div>
      UPVC / aluminium frame and doors with plain glass
    </div>
  </div>

  {/* ELECTRICAL POINTS */}
  <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      ELECTRICAL POINTS
    </div>

    <div>Power Supply</div>
    <div>3-phase power supply connection</div>

    <div>Safety Device</div>
    <div>MCBs and RCCBs</div>

    <div>Switches & Sockets</div>
    <div>
      Legrand / equivalent modular box, modular switches and sockets
    </div>

    <div>Wires</div>
    <div>
      Fire Retardant Low Smoke (FRLS) copper wire of a good-quality IS brand
    </div>

    <div>Hob Point</div>
    <div>Point provided in the kitchen</div>

    <div>DTH/TV Points</div>
    <div>Point in living and all bedrooms</div>

    <div>Internet/FTTH</div>
    <div>Point in living</div>

    <div>Split Air Conditioner</div>
    <div>Point in living and all bedrooms</div>

    <div>Exhaust Fan</div>
    <div>Point in living and all bathrooms</div>

    <div>Geyser</div>
    <div>Geyser point will be provided in all bathrooms</div>

    <div>Back-up</div>
    <div>3BHK – 750W</div>

    <div>Home Automation</div>
    <div>Lighting and fans</div>

    <div>Exhaust Fan</div>
    <div>Point will be given in all bathrooms</div>

    <div>EV Provision</div>
    <div>Provided in car parking</div>
  </div>
</section>

    </div>
  );
}
