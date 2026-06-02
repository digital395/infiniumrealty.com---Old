export default function SpecificationsPage() {
  return (
    <section className="w-full bg-[#f8f8f6] py-16 sm:py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-14 sm:mb-16 md:mb-20">
          <p className="text-xs sm:text-sm tracking-[3px] sm:tracking-[4px] text-[#b89b5e] uppercase mb-3">
            Project Details
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-wide">
            Specifications
          </h1>

          <div className="w-16 sm:w-20 md:w-24 h-[2px] bg-[#b89b5e] mx-auto mt-5 sm:mt-6"></div>
        </div>

        {/* ================= GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 md:gap-10">

          <SpecCard title="STRUCTURE">
            <SpecItem label="Structural System" value="RCC Framed Structure designed for seismic compliant (Zone 3)" />
            <SpecItem label="Masonry" value="200mm for external walls & 100mm for internal walls" />
            <SpecItem label="Floor Height (incl. slab)" value="2975 mm" />
            <SpecItem label="ATT" value="Anti-termite treatment will be provided" />
          </SpecCard>

          <SpecCard title="WALL FINISH">
            <SpecItem label="Internal walls" value="2 coats putty, 1 primer & 2 emulsion coats" />
            <SpecItem label="Ceiling" value="2 coats putty, 1 primer & 2 emulsion coats" />
            <SpecItem label="Exterior walls" value="Primer + 2 coats emulsion as per architect design" />
            <SpecItem label="Bathroom" value="1200x600mm tiles up to 2100mm height" />
            <SpecItem label="Utility" value="600x600mm tiles up to 1200mm height" />
            <SpecItem label="Toilet ceiling" value="Grid type false ceiling" />
          </SpecCard>

          <SpecCard title="FLOOR FINISH">
            <SpecItem label="Living/Dining/Bedrooms/Kitchen" value="1200x600mm Vitrified tiles" />
            <SpecItem label="Bathroom" value="600x600mm Anti-skid ceramic tiles" />
            <SpecItem label="Balcony/Utility" value="300x300mm Anti-skid tiles" />
            <SpecItem label="Private terrace" value="Pressed tiles finish" />
            <SpecItem label="Corridor" value="Vitrified tiles" />
          </SpecCard>

          <SpecCard title="KITCHEN, UTILITY & DINING">
            <SpecItem label="Kitchen" value="Open Kitchen" />
            <SpecItem label="Electrical point" value="Chimney, Wash Machine, Dish Washer & RO" />
            <SpecItem label="CP fitting" value="ROCA / Jaquar / equivalent" />
            <SpecItem label="Sink" value="Single bowl SS sink with drain board" />
            <SpecItem label="Dining Washbasin" value="As per architect design intent" />
          </SpecCard>

    {/**      <SpecCard title="BALCONY">
            <SpecItem label="Handrail" value="MS handrail as per architect’s design" />
          </SpecCard> */}

          <SpecCard title="BATHROOMS">
            <SpecItem label="Sanitary fixture" value="ROCA / Jaquar / equivalent" />
            <SpecItem label="CP fittings" value="ROCA / Jaquar / equivalent" />
            <SpecItem label="Master Bedroom Bathroom" value="Wall mounted WC, diverter, shower, wash basin" />
            <SpecItem label="Other Bathrooms" value="Wall mounted WC, diverter, shower, wash basin" />
          </SpecCard>

          <SpecCard title="JOINERY">
            <SpecItem label="Main door" value="Wooden Frame with Laminated Door 1050x2100mm" />
            <SpecItem label="Bedroom doors" value="Wooden Frame Laminated Door 900x2100mm with Godrej lock" />
            <SpecItem label="Bathroom doors" value="WPC Frame Laminated Door 750x2100mm" />
          </SpecCard>

          <SpecCard title="ELECTRICAL POINTS">
            <SpecItem label="Power Supply" value="3 Phase power supply" />
            <SpecItem label="Safety Devices" value="MCB & ELCB" />
            <SpecItem label="Wires" value="FRLS copper wires" />
            <SpecItem label="AC Point" value="Living & all bedrooms" />
            <SpecItem label="Back-up" value="2BHK - 500W | 3BHK - 750W" />
          </SpecCard>

          <SpecCard title="COMMON FEATURES">
            <SpecItem label="Lift" value="15 passenger elevators" />
            <SpecItem label="Power Back-up" value="100% for common amenities" />
            <SpecItem label="Lobby" value="Vitrified tile flooring" />
            <SpecItem label="Staircase" value="Granite/Kota flooring" />
          </SpecCard>

          <SpecCard title="OUTDOOR FEATURES">
            <SpecItem label="Water storage" value="Centralized UG sump with WTP" />
            <SpecItem label="STP" value="Centralized Sewage Treatment plant" />
            <SpecItem label="CCTV" value="Surveillance at pivotal locations" />
            <SpecItem label="Landscape" value="As per design intent" />
            <SpecItem label="EV Charge" value="Provision in Basement & Stilt Floor" />
          </SpecCard>

        </div>
      </div>
    </section>
  );
}


/* ================= COMPONENTS ================= */

function SpecCard({ title, children }) {
  return (
    <div className="group bg-white border border-gray-200 rounded-2xl 
                    p-6 sm:p-7 md:p-8 
                    transition-all duration-500 
                    hover:shadow-2xl hover:-translate-y-2">
      
      <h3 className="text-base sm:text-lg font-semibold tracking-wide mb-6 relative inline-block">
        {title}
        <span className="absolute left-0 -bottom-2 w-10 sm:w-12 h-[2px] bg-[#b89b5e] transition-all duration-500 group-hover:w-full"></span>
      </h3>

      <div className="space-y-3 sm:space-y-4">
        {children}
      </div>
    </div>
  );
}

function SpecItem({ label, value }) {
  return (
    <div className="pb-3 sm:pb-4 border-b border-gray-100 last:border-none">
      <p className="text-sm sm:text-[15px] font-medium text-gray-800">
        {label}
      </p>
      <p className="text-sm text-gray-500 mt-1 leading-relaxed">
        {value}
      </p>
    </div>
  );
}
