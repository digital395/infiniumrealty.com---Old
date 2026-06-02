export default function ConfigurationSection() {
  return (
    <section className="price-section bg-gray-100 container mx-auto px-4 py-8 lg:min-h-[400px]">
      <div className="flex flex-col justify-center items-center gap-8 md:gap-12">
        {/* Main Heading */}
        <div className="flex flex-col items-center gap-2 py-2 px-4">
          <p className="subheading capitalize text-2xl md:text-5xl font-bold mb-2">
            Configuration
          </p>
        </div>

        {/* ================= Executive ================= */}
        <div className="w-full md:w-2/3">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center lg:text-left">
            Executive
          </h2>

          <div className="w-full flex flex-col gap-6 lg:border lg:border-black lg:rounded-lg overflow-hidden bg-white">
            {/* Desktop Table */}
            <table className="w-full hidden lg:table table-auto">
              <thead>
                <tr>
                  <th className="py-3 px-4 border border-gray-400">BHK</th>
                  <th className="py-3 px-4 border border-gray-400">
                    Unit Type
                  </th>
                  <th className="py-3 px-4 border border-gray-400">
                    Super Built-up Area
                  </th>
                  <th className="py-3 px-4 border border-gray-400">Price</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-center">
                  <td className="py-3 px-4 border border-gray-400">2 BHK</td>
                  <td className="py-3 px-4 border border-gray-400">
                    Apartment
                  </td>
                  <td className="py-3 px-4 border border-gray-400">
                    1,377 sq.ft
                  </td>
                  <td className="py-3 px-4 border border-gray-400">
                    Rs.1.01 Crs Onwards*
                  </td>
                </tr>
                <tr className="text-center">
                  <td className="py-3 px-4 border border-gray-400">3 BHK</td>
                  <td className="py-3 px-4 border border-gray-400">
                    Apartment
                  </td>
                  <td className="py-3 px-4 border border-gray-400">
                    2,137 sq.ft
                  </td>
                  <td className="py-3 px-4 border border-gray-400">
                    Rs.1.5 Cr Onwards*
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Mobile Card - 2 BHK */}
            <table className="w-full table lg:hidden table-auto border border-gray-400 rounded-lg overflow-hidden bg-white">
              <tbody>
                <tr>
                  <th className="p-4 border border-gray-400 text-start w-[45%]">
                    BHK
                  </th>
                  <td className="p-4 border border-gray-400 text-start">
                    2 BHK
                  </td>
                </tr>
                <tr>
                  <th className="p-4 border border-gray-400 text-start">
                    Unit Type
                  </th>
                  <td className="p-4 border border-gray-400 text-start">
                    Apartment
                  </td>
                </tr>
                <tr>
                  <th className="p-4 border border-gray-400 text-start">
                    Super Built-up Area
                  </th>
                  <td className="p-4 border border-gray-400 text-start">
                    1,377 sq.ft
                  </td>
                </tr>
                <tr>
                  <th className="p-4 border border-gray-400 text-start">
                    Price
                  </th>
                  <td className="p-4 border border-gray-400 text-start">
                    Rs. 1.01 Crs Onwards*
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Mobile Card - 3 BHK */}
            <table className="w-full table lg:hidden table-auto border border-gray-400 rounded-lg overflow-hidden bg-white">
              <tbody>
                <tr>
                  <th className="p-4 border border-gray-400 text-start w-[45%]">
                    BHK
                  </th>
                  <td className="p-4 border border-gray-400 text-start">
                    3 BHK
                  </td>
                </tr>
                <tr>
                  <th className="p-4 border border-gray-400 text-start">
                    Unit Type
                  </th>
                  <td className="p-4 border border-gray-400 text-start">
                    Apartment
                  </td>
                </tr>
                <tr>
                  <th className="p-4 border border-gray-400 text-start">
                    Super Built-up Area
                  </th>
                  <td className="p-4 border border-gray-400 text-start">
                    2,137 sq.ft
                  </td>
                </tr>
                <tr>
                  <th className="p-4 border border-gray-400 text-start">
                    Price
                  </th>
                  <td className="p-4 border border-gray-400 text-start">
                    Rs.1.5 Cr Onwards*
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ================= Signature ================= */}
        <div className="w-full md:w-2/3">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center lg:text-left">
            Signature
          </h2>

          <div className="w-full flex flex-col gap-6 lg:border lg:border-black lg:rounded-lg overflow-hidden bg-white">
            {/* Desktop Table */}
            <table className="w-full hidden lg:table table-auto">
              <thead>
                <tr>
                  <th className="py-3 px-4 border border-gray-400">BHK</th>
                  <th className="py-3 px-4 border border-gray-400">
                    Unit Type
                  </th>
                  <th className="py-3 px-4 border border-gray-400">
                    Super Built-up Area
                  </th>
                  <th className="py-3 px-4 border border-gray-400">Price</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-center">
                  <td className="py-3 px-4 border border-gray-400">3.5 BHK</td>
                  <td className="py-3 px-4 border border-gray-400">
                    Apartment
                  </td>
                  <td className="py-3 px-4 border border-gray-400">
                    2,537 sq.ft
                  </td>
                  <td className="py-3 px-4 border border-gray-400">
                    Rs.2.02 Crs Onwards*
                  </td>
                </tr>
                <tr className="text-center">
                  <td className="py-3 px-4 border border-gray-400">4 BHK</td>
                  <td className="py-3 px-4 border border-gray-400">
                    Apartment
                  </td>
                  <td className="py-3 px-4 border border-gray-400">
                    3,332 sq.ft
                  </td>
                  <td className="py-3 px-4 border border-gray-400">
                    Rs.2.83 Cr Onwards*
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Mobile Card - 3.5 BHK */}
            <table className="w-full table lg:hidden table-auto border border-gray-400 rounded-lg overflow-hidden bg-white">
              <tbody>
                <tr>
                  <th className="p-4 border border-gray-400 text-start w-[45%]">
                    BHK
                  </th>
                  <td className="p-4 border border-gray-400 text-start">
                    3.5 BHK
                  </td>
                </tr>
                <tr>
                  <th className="p-4 border border-gray-400 text-start">
                    Unit Type
                  </th>
                  <td className="p-4 border border-gray-400 text-start">
                    Apartment
                  </td>
                </tr>
                <tr>
                  <th className="p-4 border border-gray-400 text-start">
                    Super Built-up Area
                  </th>
                  <td className="p-4 border border-gray-400 text-start">
                    2,537 sq.ft
                  </td>
                </tr>
                <tr>
                  <th className="p-4 border border-gray-400 text-start">
                    Price
                  </th>
                  <td className="p-4 border border-gray-400 text-start">
                    Rs.2.02 Crs Onwards*
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Mobile Card - 4 BHK */}
            <table className="w-full table lg:hidden table-auto border border-gray-400 rounded-lg overflow-hidden bg-white">
              <tbody>
                <tr>
                  <th className="p-4 border border-gray-400 text-start w-[45%]">
                    BHK
                  </th>
                  <td className="p-4 border border-gray-400 text-start">
                    4 BHK
                  </td>
                </tr>
                <tr>
                  <th className="p-4 border border-gray-400 text-start">
                    Unit Type
                  </th>
                  <td className="p-4 border border-gray-400 text-start">
                    Apartment
                  </td>
                </tr>
                <tr>
                  <th className="p-4 border border-gray-400 text-start">
                    Super Built-up Area
                  </th>
                  <td className="p-4 border border-gray-400 text-start">
                    3,332 sq.ft
                  </td>
                </tr>
                <tr>
                  <th className="p-4 border border-gray-400 text-start">
                    Price
                  </th>
                  <td className="p-4 border border-gray-400 text-start">
                    Rs.2.83 Cr Onwards*
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
