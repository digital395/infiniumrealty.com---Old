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
  <h4 className="subheading w-full text-center">
     Villas & Town Houses Specifications
  </h4>
{/* SPECIFICATIONS - VILLAS & TOWN HOUSES */}
{/* SPECIFICATIONS - VILLAS & TOWN HOUSES */}
<div className="tb-heading w-full grid grid-cols-3 gap-px justify-center text-left">

  {/* Main Title */}
  <div
    className="col-span-3 text-center primary-btn px-4 py-2 rounded-sm"
    onClick={onHeadClick}
  >
    SPECIFICATIONS
  </div>

  {/* Column Headers */}
  <div className="px-4 py-3 font-semibold text-center !text-center">
    KEY FEATURE
  </div>

  <div className="px-4 py-3 font-semibold text-center !text-center">
    VILLAS
  </div>

  <div className="px-4 py-3 font-semibold text-center !text-center">
    TOWN HOUSES
  </div>

  {/* Living & Dining */}
  <div className="px-4 py-3 !text-left">
    Living & Dining
  </div>
  <div className="px-4 py-3 !text-left">
    Marble flooring
  </div>
  <div className="px-4 py-3 !text-left">
    Vitrified tiles (1800 × 1200 mm)
  </div>

  {/* Master Bedroom */}
  <div className="px-4 py-3 !text-left">
    Master Bedroom
  </div>
  <div className="px-4 py-3 !text-left">
    Wooden flooring
  </div>
  <div className="px-4 py-3 !text-left">
    Vitrified tiles (1200 × 600 mm)
  </div>

  {/* Other Bedrooms, Kitchen & Utility */}
  <div className="px-4 py-3 !text-left">
    Other Bedrooms, Kitchen & Utility
  </div>
  <div className="px-4 py-3 !text-left">
    Vitrified tiles (1200 × 600 mm)
  </div>
  <div className="px-4 py-3 !text-left">
    Vitrified tiles (1200 × 600 mm)
  </div>

  {/* Bathroom Flooring */}
  <div className="px-4 py-3 !text-left">
    Bathroom Flooring
  </div>
  <div className="px-4 py-3 !text-left">
    Anti-skid ceramic tiles (1200 × 600 mm)
  </div>
  <div className="px-4 py-3 !text-left">
    Anti-skid ceramic tiles (600 × 600 mm)
  </div>

  {/* Staircase */}
  <div className="px-4 py-3 !text-left">
    Staircase
  </div>
  <div className="px-4 py-3 !text-left">
    Marble flooring
  </div>
  <div className="px-4 py-3 !text-left">
    Granite flooring
  </div>

  {/* Balcony Flooring */}
  <div className="px-4 py-3 !text-left">
    Balcony Flooring
  </div>
  <div className="px-4 py-3 !text-left">
    Anti-skid ceramic tiles (200 × 1200 mm)
  </div>
  <div className="px-4 py-3 !text-left">
    Anti-skid ceramic tiles (400 × 400 mm)
  </div>

  {/* Main Door */}
  <div className="px-4 py-3 !text-left">
    Main Door
  </div>
  <div className="px-4 py-3 !text-left">
    Teak wooden frame with veneer shutter of size 1200 × 2400 mm, with polish.
  </div>
  <div className="px-4 py-3 !text-left">
    Teak wooden frame with veneer shutter of size 1050 × 2400 mm, with polish.
  </div>

  {/* Bedroom Doors */}
  <div className="px-4 py-3 !text-left">
    Bedroom Doors
  </div>
  <div className="px-4 py-3 !text-left">
    Seasoned wooden frame with laminated door of size 900 × 2400 mm
  </div>
  <div className="px-4 py-3 !text-left">
    Seasoned wooden frame with laminated door of size 900 × 2100 mm
  </div>

  {/* Bathroom Doors */}
  <div className="px-4 py-3 !text-left">
    Bathroom Doors
  </div>
  <div className="px-4 py-3 !text-left">
    Good-quality WPC frame with laminated door of size 750 × 2400 mm
  </div>
  <div className="px-4 py-3 !text-left">
    Good-quality WPC frame with laminated door of size 750 × 2100 mm
  </div>

  {/* Smart Features */}
  <div className="px-4 py-3 !text-left">
    Smart Features
  </div>
  <div className="px-4 py-3 !text-left">
    Digital door lock with 6-options (Key, Card, Fingerprint, PIN, Camera and
    App Control)
  </div>
  <div className="px-4 py-3 !text-left">
    Digital door lock with 4-options (Key, Card, Fingerprint and PIN)
  </div>

  {/* Windows */}
  <div className="px-4 py-3 !text-left">
    Windows
  </div>
  <div className="px-4 py-3 !text-left">
    UPVC / Aluminium with SS mosquito mesh
  </div>
  <div className="px-4 py-3 !text-left">
    UPVC / Aluminium
  </div>

  {/* Bathroom Wall Finish */}
  <div className="px-4 py-3 !text-left">
    Bathroom Wall Finish
  </div>
  <div className="px-4 py-3 !text-left">
    Glazed/matte ceramic wall tile (1200 × 600 mm) for a height of 2400 mm
  </div>
  <div className="px-4 py-3 !text-left">
    Glazed/matte ceramic wall tile (1200 × 600 mm) for a height of 2100 mm
  </div>

  {/* CP & Sanitary Fittings */}
  <div className="px-4 py-3 !text-left">
    CP & Sanitary Fittings
  </div>
  <div className="px-4 py-3 !text-left">
    Kohler/American Standard/equivalent
  </div>
  <div className="px-4 py-3 !text-left">
    ROCA/Jaguar/equivalent
  </div>

  {/* Master Bedroom Bathroom */}
  <div className="px-4 py-3 !text-left">
    Master Bedroom Bathroom
  </div>
  <div className="px-4 py-3 !text-left">
    Wall-mounted WC with cistern, health faucet, single-lever diverter,
    hand shower, overhead rain shower with glass partition and countertop
    wash basin
  </div>
  <div className="px-4 py-3 !text-left">
    Wall-mounted WC with cistern, health faucet, single-lever diverter,
    rain shower and countertop wash basin
  </div>

  {/* Other Bathrooms */}
  <div className="px-4 py-3 !text-left">
    Other Bathrooms
  </div>
  <div className="px-4 py-3 !text-left">
    Wall-mounted WC with cistern, health faucet, single-lever diverter,
    overhead shower with a countertop wash basin
  </div>
  <div className="px-4 py-3 !text-left">
    Wall-mounted WC with cistern, health faucet, single-lever diverter,
    overhead shower with a semi-pedestal wash basin
  </div>

  {/* Bathroom Lights */}
  <div className="px-4 py-3 !text-left">
    Bathroom Lights
  </div>
  <div className="px-4 py-3 !text-left">
    Sensor provision for toilet lights
  </div>
  <div className="px-4 py-3 !text-left">
    -
  </div>

</div>
  {/* KEY FEATURES - VILLAS & TOWN HOUSES */}
  <div className="tb-heading w-full grid grid-cols-3 gap-px justify-center">
    <div className="font-bold">KEY FEATURES</div>
    <div className="font-bold">VILLAS</div>
    <div className="font-bold">TOWN HOUSES</div>

    <div>Living & Dining</div>
    <div>Marble flooring</div>
    <div>Vitrified tiles (1800 × 1200 mm)</div>

    <div>Master Bedroom</div>
    <div>Wooden flooring</div>
    <div>Vitrified tiles (1200 × 600 mm)</div>

    <div>Other Bedrooms, Kitchen & Utility</div>
    <div>Vitrified tiles (1200 × 600 mm)</div>
    <div>Vitrified tiles (1200 × 600 mm)</div>

    <div>Bathroom Flooring</div>
    <div>Anti-skid ceramic tiles (1200 × 600 mm)</div>
    <div>Anti-skid ceramic tiles (600 × 600 mm)</div>

    <div>Staircase</div>
    <div>Marble Flooring</div>
    <div>Granite flooring</div>

    <div>Balcony Flooring</div>
    <div>Anti-skid ceramic tiles (200 × 1200 mm)</div>
    <div>Anti-skid ceramic tiles (400 × 400 mm)</div>

    <div>Main Door</div>
    <div>
      Teak wooden frame with veneer shutter of size 1200 × 2400 mm, with
      polish.
    </div>
    <div>
      Teak wooden frame with veneer shutter of size 1050 × 2400 mm, with
      polish.
    </div>

    <div>Bedroom Doors</div>
    <div>
      Seasoned wooden frame with laminated door of size 900 × 2400 mm
    </div>
    <div>
      Seasoned wooden frame with laminated door of size 900 × 2100 mm.
    </div>

    <div>Bathroom Doors</div>
    <div>
      Good-quality WPC frame with laminated door of size 750 × 2400 mm.
    </div>
    <div>
      Good-quality WPC frame with laminated door of size 750 × 2100 mm.
    </div>

    <div>Smart Features</div>
    <div>
      Digital door lock with 6-options (Key, Card, Fingerprint, PIN, Camera
      and App Control)
    </div>
    <div>
      Digital door lock with 4-options (Key, Card, Fingerprint and PIN)
    </div>

    <div>Windows</div>
    <div>UPVC / Aluminium with SS mosquito mesh</div>
    <div>UPVC / Aluminium</div>

    <div>Bathroom Wall Finish</div>
    <div>
      Glazed/matte ceramic wall tile (1200 × 600 mm) for a height of 2400 mm
    </div>
    <div>
      Glazed/matte ceramic wall tile (1200 × 600 mm) for a height of 2100 mm
    </div>

    <div>CP & Sanitary Fittings</div>
    <div>Kohler/American Standard/equivalent</div>
    <div>ROCA/Jaguar/equivalent</div>

    <div>Master Bedroom Bathroom</div>
    <div>
      Wall-mounted WC with cistern, health faucet, single-lever diverter,
      hand shower, overhead rain shower with glass partition and countertop
      wash basin
    </div>
    <div>
      Wall-mounted WC with cistern, health faucet, single-lever diverter,
      rain shower and countertop wash basin
    </div>

    <div>Other Bathrooms</div>
    <div>
      Wall-mounted WC with cistern, health faucet, single-lever diverter,
      overhead shower with a countertop wash basin
    </div>
    <div>
      Wall-mounted WC with cistern, health faucet, single-lever diverter,
      overhead shower with a semi-pedestal wash basin
    </div>

    <div>Bathroom Lights</div>
    <div>Sensor provision for toilet lights</div>
    <div>-</div>
  </div>

  {/* COMMON SPECIFICATIONS */}

  <h4 className="subheading w-full text-center">
   Villas & Town Houses Common Specifications
  </h4>

  {/* STRUCTURE */}
  <div
    className="tb-heading w-full grid grid-cols-2 gap-px justify-center selected"
    onClick={onHeadClick}
  >
    <div className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm">
      1. STRUCTURE
    </div>

    <div>Floors</div>
    <div>Ground + 1st floor</div>

    <div>Structural System</div>
    <div>
      RCC framed structure designed for seismic compliance (Zone 3)
    </div>

    <div>Masonry</div>
    <div>
      200 mm for external walls and 100 mm for internal walls
    </div>

    <div>Floor-to-floor Height (including slab)</div>
    <div>Will be maintained at 3150 mm</div>

    <div>ATT</div>
    <div>Anti-termite treatment will be done</div>
  </div>

  {/* WALL FINISH */}
  <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      2. WALL FINISH
    </div>

    <div>Internal Walls</div>
    <div>
      Finished with 2 coats of putty, 1 coat of primer and 2 coats of
      emulsion
    </div>

    <div>Ceiling</div>
    <div>
      Finished with 2 coats of putty, 1 coat of primer and 2 coats of
      emulsion
    </div>

    <div>Exterior Walls</div>
    <div>
      Finished with 1 coat of primer and 2 coats of emulsion paint, with
      colour as per architect design
    </div>

    <div>Kitchen</div>
    <div>Open kitchen</div>
  </div>

  {/* FLOOR FINISH */}
  <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      3. FLOOR FINISH
    </div>

    <div>Private Open Terrace (if applicable)</div>
    <div>Pressed clay tile finish</div>

    <div>Car Parking</div>
    <div>Durable parking tiles</div>
  </div>

  {/* KITCHEN, UTILITY & DINING */}
  <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      4. KITCHEN, UTILITY & DINING
    </div>

    <div>Kitchen / Utility</div>
    <div>
      Open kitchen/utility (plumbing and electrical provision will be
      provided)
    </div>

    <div>Electrical points</div>
    <div>
      Chimney, washing machine, dishwasher and water purifier
    </div>

    <div>Dining Washbasin</div>
    <div>Countertop wash basin</div>
  </div>

  {/* JOINERY */}
  <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      5. JOINERY
    </div>

    <div>Terrace Doors</div>
    <div>Steel doors</div>
  </div>

  {/* ELECTRICAL POINTS */}
  <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      6. ELECTRICAL POINTS
    </div>

    <div>Power Supply</div>
    <div>3-phase power supply connection</div>

    <div>Safety Device</div>
    <div>MCB and RCCB protection</div>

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
    <div>DTH point will be given in Living and all Bedrooms</div>

    <div>Internet / FTTH</div>
    <div>Provision will be given in Living</div>

    <div>Split Air Conditioner</div>
    <div>Point in living and all Bedrooms</div>

    <div>Home Automation</div>
    <div>Lighting and fans</div>

    <div>Exhaust Fan</div>
    <div>Point will be given in all bathrooms</div>

    <div>Solar Water Heater</div>
    <div>100 L solar water heater will be provided</div>

    <div>Back-up</div>
    <div>UPS provision for lighting loads</div>
  </div>
</section>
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
    <div>2BHK – 500W and 3BHK – 750W</div>

    <div>Home Automation</div>
    <div>Lighting and fans</div>

    <div>Exhaust Fan</div>
    <div>Point will be given in all bathrooms</div>

    <div>EV Provision</div>
    <div>Provided in car parking</div>
  </div>
</section>
{/* <section
  id="spec-table"
  className="container mx-auto lg:w-2/3 grid items-stretch justify-stretch gap-6 px-4 py-12"
>
  <h4 className="subheading w-full text-center">
    Row Villa Specifications
  </h4>

  {/* STRUCTURE */}
  {/* <div
    className="tb-heading w-full grid grid-cols-2 gap-px justify-center selected"
    onClick={onHeadClick}
  >
    <div className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm">
      STRUCTURE
    </div>

    <div>Floors</div>
    <div>Ground + 1st floor</div>

    <div>Structure System</div>
    <div>
      RCC Framed structure – earthquake resistant (seismic compliant – Zone 3)
    </div>

    <div>Masonry</div>
    <div>
      200mm external walls & 100mm internal walls with solid blocks
    </div>

    <div>Configuration</div>
    <div>3150 mm</div>

    <div>ATT</div>
    <div>Anti-termite treatment will be provided</div>
  </div> */}

  {/* FLOOR FINISHES */}
  {/* <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      FLOOR FINISHES
    </div>

    <div>Living & Dining</div>
    <div>Premium range 1800mm x 1200mm vitrified tiles</div>

    <div>Bedrooms & Kitchen</div>
    <div>Premium range 1200mm x 600mm vitrified tiles</div>

    <div>Outdoor Deck Area</div>
    <div>Wood-finish deck tiles</div>

    <div>Balconies, Toilets & Utility</div>
    <div>Anti-skid tiles</div>

    <div>Car Park</div>
    <div>Durable parking tiles</div>

    <div>Open Terrace</div>
    <div>Weather-resistant pressed clay tiles</div> */}
  {/* </div> */}

  {/* WALL & CEILING FINISHES */}
  {/* <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      WALL & CEILING FINISHES
    </div>

    <div>Internal Walls & Ceilings</div>
    <div>
      2 coats of putty, 1 coat of primer & 2 coats of premium emulsion paint
    </div>

    <div>Exterior & Elevation</div>
    <div>Weather-resistant texture finish</div>

    <div>Bathrooms</div>
    <div>Wall dado – up to 2100mm from FFL</div>
  </div> */}

  {/* KITCHEN */}
  {/* <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      KITCHEN
    </div>

    <div>Electrical Provision</div>
    <div>
      For mixer / grinder, refrigerator, chimney, hob, and oven
    </div>

    <div>Others</div>
    <div>
      Open kitchen – only walls & electrical / plumbing provisions
    </div>
  </div> */}

  {/* UTILITY */}
  {/* <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      UTILITY
    </div>

    <div>Sink Area</div>
    <div>
      Polished granite slab with wall dado, SS sink with drain board and sink
      faucet of reputed brands
    </div>

    <div>Electrical Provision</div>
    <div>
      For dishwasher, RO purifier and washing machine
    </div>

    <div>Plumbing Provision</div>
    <div>
      For sink faucet, dishwasher, RO purifier and washing machine
    </div>
  </div> */}

  {/* STAIRCASE */}
  {/* <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      STAIRCASE
    </div>

    <div>Staircase</div>
    <div>Granite flooring, MS handrails with wooden top</div>
  </div> */}

  {/* BATHROOM */}
  {/* <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      BATHROOM
    </div>

    <div>CP & Sanitary Fixtures</div>
    <div>
      Premium brands – American Standard / Jaquar / equivalent
    </div>

    <div>Master Bathroom</div>
    <div>Rain shower, counter-top washbasin</div>

    <div>Cistern</div>
    <div>GEBERIT tanks & concealed cisterns</div>
  </div> */}

  {/* DOORS */}
  {/* <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      DOORS
    </div>

    <div>Main Door</div>
    <div>
      Teak wood frame with designer veneer shutter, secure digital door lock
      with 4 operation modes
    </div>

    <div>Bedroom Doors</div>
    <div>
      Seasoned wood frame with designer shutters, Yale / equivalent door
      hardware
    </div>

    <div>Bathroom Doors</div>
    <div>Waterproof doors</div>

    <div>External Doors</div>
    <div>Weather-proof & secure doors</div>
  </div> */}

  {/* WINDOWS & FRENCH DOORS */}
  {/* <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      WINDOWS & FRENCH DOORS
    </div>

    <div>Windows</div>
    <div>UPVC windows</div>

    <div>French Doors</div>
    <div>UPVC frame & shutters</div>

    <div>Ventilators</div>
    <div>UPVC frames with louvered glass panes</div>
  </div> */}

  {/* ELECTRICAL FIXTURES & FITTINGS */}
  {/* <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      ELECTRICAL FIXTURES & FITTINGS
    </div>

    <div>Power Supply</div>
    <div>3 phase power supply</div>

    <div>Safety Devices</div>
    <div>MCB, ELCB & DB (ABB / Legrand or equivalent)</div>

    <div>Cables / Wires</div>
    <div>
      Fire retardant low smoke (FRLS) Copper wires – Polycab / Havells /
      equivalent
    </div>

    <div>Switches & Sockets</div>
    <div>Legrand / Honeywell / equivalent</div>

    <div>Air Condition Points</div>
    <div>Split AC electrical points for living & bedrooms</div>

    <div>DTH / TV Points</div>
    <div>DTH point in living & master bedroom</div>

    <div>Power Backup</div>
    <div>UPS provision will be provided</div>
  </div> */}

  {/* ADDITIONAL FEATURES */}
  {/* <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
    <div
      className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm"
      onClick={onHeadClick}
    >
      ADDITIONAL FEATURES
    </div>

    <div>Internet Fiber to Home</div>
    <div>Provision in living room</div>

    <div>External Gas Provision</div>
    <div>
      Piped Gas – External gas storage with concealed pipeline into kitchen
    </div>

    <div>Solar Water Heater</div>
    <div>Solar water heater for all villas (100L)</div>

    <div>Landscaping</div>
    <div>External hard / soft landscaping</div>
  </div> */}
{/* </section> */} 
    </div>
  );
}
