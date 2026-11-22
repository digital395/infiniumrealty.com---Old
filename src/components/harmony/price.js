export default function () {
  const villas = [
    {
      bhk: "3 BHK",
      unitType: "Executive Villa",
      area: "2316 sq.ft.",
      price: "2.37 Crs",
      launchPrice: "2.40 Crs",
      specialOffer: "11 L",
    },
    {
      bhk: "3 BHK",
      unitType: "Signature Villa",
      area: "2681 sq.ft.",
      price: "3.12 Crs",
      launchPrice: "2.99 Crs",
      specialOffer: "13 L",
    },
    {
      bhk: "4 BHK",
      unitType: "Signature Villa",
      area: "3716 sq.ft.",
      price: "4.33 Crs",
      launchPrice: "4.14 Crs",
      specialOffer: "19 L",
    },
  ];

  const apartments = [
    {
      bhk: "3 BHK",
      unitType: "Apartment",
      area: "1481 sq.ft.",
      price: "1.15 Crs",
      launchPrice: "1.07 Crs",
      specialOffer: "8 L",
    },
    {
      bhk: "3 BHK",
      unitType: "Apartment Grande",
      area: "1764 sq.ft.",
      price: "1.37 Crs",
      launchPrice: "1.28 Crs",
      specialOffer: "9 L",
    },
  ];

  return (
    <section className="price-section bg-gray-100 container mx-auto px-4 py-6 lg:min-h-[400px]">
      <div className="flex flex-col justify-center items-center gap-6 md:gap-12">

        <div className="flex flex-col items-center gap-2 py-2 px-4">
          <p className="subheading capitalize text-2xl md:text-5xl font-bold mb-2">
            Configuration Table
          </p>
        </div>

        {/* ================= VILLAS ================= */}
        <div className="w-full flex flex-col gap-6 md:w-2/3">
          <h3 className="text-center text-xl md:text-2xl font-bold">
            Villas
          </h3>

          <div className="lg:border lg:border-black lg:rounded-lg overflow-hidden">

            {/* Desktop Table */}
            <table className="w-full hidden lg:table table-auto">
              <thead>
                <tr>
                  <th className="py-2 px-4 border border-gray-400">
                    BHK
                  </th>
                  <th className="py-2 px-4 border border-gray-400">
                    Unit Type
                  </th>
                  <th className="py-2 px-4 border border-gray-400">
                    Super Built-up Area
                  </th>
                  <th className="py-2 px-4 border border-gray-400">
                    Price
                  </th>
                  <th className="py-2 px-4 border border-gray-400">
                    Launch Price
                  </th>
                  <th className="py-2 px-4 border border-gray-400">
                    Spl. Offer
                  </th>
                </tr>
              </thead>

              <tbody>
                {villas.map((villa, index) => (
                  <tr className="text-center" key={index}>
                    <td className="py-2 px-4 border border-gray-400">
                      {villa.bhk}
                    </td>

                    <td className="py-2 px-4 border border-gray-400">
                      {villa.unitType}
                    </td>

                    <td className="py-2 px-4 border border-gray-400">
                      {villa.area}
                    </td>

                    <td className="py-2 px-4 border border-gray-400">
                      {villa.price}
                    </td>

                    <td className="py-2 px-4 border border-gray-400">
                      {villa.launchPrice}
                    </td>

                    <td className="py-2 px-4 border border-gray-400">
                      {villa.specialOffer}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Mobile Tables */}
            <div className="flex flex-col gap-6 lg:hidden">
              {villas.map((villa, index) => (
                <table
                  className="w-full table-auto border-2 border-opacity-40 border-gray-500"
                  key={index}
                >
                  <tbody>
                    <tr>
                      <th className="p-4 border border-gray-400 text-start">
                        BHK
                      </th>
                      <td className="p-4 border border-gray-400 text-start">
                        {villa.bhk}
                      </td>
                    </tr>

                    <tr>
                      <th className="p-4 border border-gray-400 text-start">
                        Unit Type
                      </th>
                      <td className="p-4 border border-gray-400 text-start">
                        {villa.unitType}
                      </td>
                    </tr>

                    <tr>
                      <th className="p-4 border border-gray-400 text-start">
                        Super Built-up Area
                      </th>
                      <td className="p-4 border border-gray-400 text-start">
                        {villa.area}
                      </td>
                    </tr>

                    <tr>
                      <th className="p-4 border border-gray-400 text-start">
                        Price
                      </th>
                      <td className="p-4 border border-gray-400 text-start">
                        {villa.price}
                      </td>
                    </tr>

                    <tr>
                      <th className="p-4 border border-gray-400 text-start">
                        Launch Price
                      </th>
                      <td className="p-4 border border-gray-400 text-start">
                        {villa.launchPrice}
                      </td>
                    </tr>

                    <tr>
                      <th className="p-4 border border-gray-400 text-start">
                        Spl. Offer
                      </th>
                      <td className="p-4 border border-gray-400 text-start">
                        {villa.specialOffer}
                      </td>
                    </tr>
                  </tbody>
                </table>
              ))}
            </div>
          </div>
        </div>

        {/* ================= APARTMENTS ================= */}
        <div className="w-full flex flex-col gap-6 md:w-2/3">
          <h3 className="text-center text-xl md:text-2xl font-bold">
            Apartments
          </h3>

          <div className="lg:border lg:border-black lg:rounded-lg overflow-hidden">

            {/* Desktop Table */}
            <table className="w-full hidden lg:table table-auto">
              <thead>
                <tr>
                  <th className="py-2 px-4 border border-gray-400">
                    BHK
                  </th>

                  <th className="py-2 px-4 border border-gray-400">
                    Unit Type
                  </th>

                  <th className="py-2 px-4 border border-gray-400">
                    Super Built-up Area
                  </th>

                  <th className="py-2 px-4 border border-gray-400">
                    Price
                  </th>

                  <th className="py-2 px-4 border border-gray-400">
                    Launch Price
                  </th>

                  <th className="py-2 px-4 border border-gray-400">
                    Spl. Offer
                  </th>
                </tr>
              </thead>

              <tbody>
                {apartments.map((apartment, index) => (
                  <tr className="text-center" key={index}>
                    <td className="py-2 px-4 border border-gray-400">
                      {apartment.bhk}
                    </td>

                    <td className="py-2 px-4 border border-gray-400">
                      {apartment.unitType}
                    </td>

                    <td className="py-2 px-4 border border-gray-400">
                      {apartment.area}
                    </td>

                    <td className="py-2 px-4 border border-gray-400">
                      {apartment.price}
                    </td>

                    <td className="py-2 px-4 border border-gray-400">
                      {apartment.launchPrice}
                    </td>

                    <td className="py-2 px-4 border border-gray-400">
                      {apartment.specialOffer}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Mobile Tables */}
            <div className="flex flex-col gap-6 lg:hidden">
              {apartments.map((apartment, index) => (
                <table
                  className="w-full table-auto border-2 border-opacity-40 border-gray-500"
                  key={index}
                >
                  <tbody>
                    <tr>
                      <th className="p-4 border border-gray-400 text-start">
                        BHK
                      </th>
                      <td className="p-4 border border-gray-400 text-start">
                        {apartment.bhk}
                      </td>
                    </tr>

                    <tr>
                      <th className="p-4 border border-gray-400 text-start">
                        Unit Type
                      </th>
                      <td className="p-4 border border-gray-400 text-start">
                        {apartment.unitType}
                      </td>
                    </tr>

                    <tr>
                      <th className="p-4 border border-gray-400 text-start">
                        Super Built-up Area
                      </th>
                      <td className="p-4 border border-gray-400 text-start">
                        {apartment.area}
                      </td>
                    </tr>

                    <tr>
                      <th className="p-4 border border-gray-400 text-start">
                        Price
                      </th>
                      <td className="p-4 border border-gray-400 text-start">
                        {apartment.price}
                      </td>
                    </tr>

                    <tr>
                      <th className="p-4 border border-gray-400 text-start">
                        Launch Price
                      </th>
                      <td className="p-4 border border-gray-400 text-start">
                        {apartment.launchPrice}
                      </td>
                    </tr>

                    <tr>
                      <th className="p-4 border border-gray-400 text-start">
                        Spl. Offer
                      </th>
                      <td className="p-4 border border-gray-400 text-start">
                        {apartment.specialOffer}
                      </td>
                    </tr>
                  </tbody>
                </table>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}