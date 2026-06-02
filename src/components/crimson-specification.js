export default function() {

    function onHeadClick(e){
        document.querySelector(".tb-heading.selected").classList.remove('selected');
        e.target.parentNode.classList.add('selected')
    }

    return (
        <section id="spec-table" className="container mx-auto lg:w-2/3 grid items-stretch justify-stretch gap-6 px-4 py-12">
            <h4 className='subheading w-full text-center'>Specifications</h4>
            <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center selected" onClick={onHeadClick}>
                <div className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm">STRUCTURE</div>
                <div className="">Floors </div>
                <div className="">Basement + Ground + 5 Floors </div>
                <div className="">Structure system </div>
                <div className="">RCC Framed Structure with isolated footing-Earthquake resistant (Seismic compliant-Zone 3)</div>
                <div className="">Masonry </div>
                <div className="">200mm external walls & 100mm internal walls </div>
                <div className="">Floor to Floor Height </div>
                <div className="">2950 mm (incl. slab) </div>
                <div className="">ATT </div>
                <div className="">Anti-termite treatment will be provided</div>
            </div>
            <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
                <div className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm" onClick={onHeadClick}>FLOOR FINISHES</div>
                <div className="">Living, Dining, Kitchen, Bedrooms </div>
                <div className="">600x600 mm premium vitrified tiles</div>
                <div className="">Toilets, Balcony & Utility </div>
                <div className="">Anti-skid Ceramic tile</div>
                <div className="">Common Areas</div>
                <div className="">Anti-skid Ceramic tile</div>
                <div className="">Staircase</div>
                <div className="">Granite flooring with MS handrails</div>
                <div className="">Terrace</div>
                <div className="">Weather resistant pressed clay tile</div>
            </div>

            <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
                <div className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm" onClick={onHeadClick}>WALL & CEILING FINISHES</div>
                <div className="">Living, Dining, Bedrooms</div>
                <div className="">2 Coats of Putty, 1 Coat of Primer & 2 Coats of Premium Emulsion Paint</div>
                <div className="">Exterior Walls </div>
                <div className="">As per Architect’s design intent</div>
            </div>
            
            <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
                <div className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm" onClick={onHeadClick}>KITCHEN/UTILITY</div>
                <div className="">Counter Top</div>
                <div className="">Polished granite slab of 600 mm width at 860 mm height from the finished floor level</div>
                <div className="">Wall Dado</div>
                <div className="">Wall tiles for 600 mm height from counter top</div>
                <div className="">Electrical Provision </div>
                <div className="">One point each for Mixer / Grinder, Refrigerator and Oven</div>
                <div className="">Plumbing Provision </div>
                <div className="">One point each for Sink faucet and Water Purifier</div>
                <div className="">Others </div>
                <div className=""><li>Provision for chimney</li>
                <li>Leading good quality brand SS sink with drain board and
                sink faucet</li></div>
            </div>
            {/* <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
                <div className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm" onClick={onHeadClick}>HANDRAIL FINISH</div>
                <div className="">Staircase </div>
                <div className="">MS Handrails with Wooden handle as per architect’s design </div>
            </div> */}
            <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
                <div className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm" onClick={onHeadClick}>BATHROOM</div>
                <div className="">Sanitary Fixtures & CP Fittings</div>
                <div className="">Top Brands Jaquar/American Standard equivalent</div>
                <div className="">Inner pipe lines</div>
                <div className=""><li>Concealed CPVC pipe lines</li> <li>UPVC for other plumbing
                lines</li> <li>PVC line for underground drainage</li></div>
                <div className="">Wall Dado</div>
                <div className="">Wall tiles up to 7' height from Finished Floor Level</div>
                <div className="">Others</div>
                <div className="">Provision for exhaust will be provided in all bathrooms, electrical provision for shaver / hair dryer, geyser and exhaust fan inside the bathrooms will be provided</div>
            </div>
            <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
                <div className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm" onClick={onHeadClick}>DOORS</div>
                <div className="">Main Door </div>
                <div className="">Seasoned wood frame with designer shutter of 7' height with stylish inlay and Digital door lock with smart access features</div>
                <div className="">Bedroom Doors </div>
                <div className="">Seasoned wood frame with designer shutter/FRP Door of 7' height with leading good quality locks, handles & door stopper</div>
                <div className="">Bathroom Doors </div>
                <div className="">Waterproof Doors</div>
            </div>
            <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
                <div className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm" onClick={onHeadClick}>WINDOWS & FRENCH DOORS</div>
                <div className="">Windows </div>
                <div className="">UPVC/Aluminium windows</div>
                <div className="">French Doors </div>
                <div className="">UPVC/Aluminium frame & shutters</div>
                <div className="">Ventilators </div>
                <div className="">UPVC/Aluminium frames</div>
            </div>
            <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
                <div className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm" onClick={onHeadClick}>ELECTRICAL FIXTURES & FITTINGS</div>
                <div className="">Power Supply </div>
                <div className="">3 Phase power supply will be provided </div>
                <div className="">Safety Devices </div>
                <div className="">MCB, ELCB & DB of leading brands</div>
                <div className="">Cables / Wires </div>
                <div className="">Fire Retardant Low Smoke (FRLS) copper wires of leading brands (Finolex/Havells/Equivalent)</div>
                <div className="">Switches & Sockets </div>
                <div className="">Leading brands (Honeywell/Schneider/Equivalent)</div>
                <div className="">Air Conditioner Points </div>
                <div className="">Split AC points will be provided for master bedroom and living only (electrical & core-cutting only)</div>
                <div className="">DTH / TV Points </div>
                <div className="">DTH point will be given in living/ dining and Master bedroom</div>
                <div className="">Power Backup </div>
                <div className="">Power backup for all homes (500 W)</div>
            </div>
            <div className="tb-heading w-full grid grid-cols-2 gap-px justify-center">
                <div className="col-span-2 text-center primary-btn px-4 py-2 rounded-sm" onClick={onHeadClick}>ADDITIONAL FEATURES</div>
                <div className="">Intercom Point </div>
                <div className="">Provision will be given in Living Room</div>
                <div className="">Internet/FTTH Provision</div>
                <div className="">Provision will be given in Living Room</div>
                <div className="">Drinking Water</div>
                <div className="">Centralized UG Sump with Water Treatment Plant</div>
                <div className="">Sewage Treatment</div>
                <div className="">Centralized STP</div>
                <div className="">Rain Water</div>
                <div className="">Rain Water Harvesting planned</div>
                <div className="">Safety</div>
                <div className="">24x7 Surveillance with CCTV across all common areas</div>
                <div className="">Security</div>
                <div className="">Security Booth at the entrance / Entry & exit controlled using mobile app</div>
                <div className="">Compound Wall</div>
                <div className="">All around site periphery fenced with compound wall with entry / exit gates</div>
                <div className="">Landscape</div>
                <div className="">External landscape as per Architect's design intent</div>
                <div className="">Common Amenities Power Backup</div>
                <div className="">100% power back-up for all common areas, services & amenities</div>
                <div className="">Lifts</div>
                <div className="">Automatic lifts with safety features from top brand</div>
            </div>
        </section>
    )
}