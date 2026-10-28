
export default function () {
  return (
    <section className="price-section bg-gray-100 container mx-auto px-4 py-6 lg:min-h-[400px]">
      <div className="flex flex-col justify-center items-center gap-6 md:gap-12">
        <div className="flex flex-col items-center gap-2 py-2 px-4">
          <p className="subheading capitalize text-2xl md:text-5xl font-bold mb-2">
            Configuration
          </p>
        </div>

        <div className="w-full flex flex-col gap-6 md:w-2/3 lg:border lg:border-black lg:rounded-lg overflow-hidden">
          {/* Desktop Table */}
          <table className="w-full hidden lg:table table-auto">
            <thead>
              <tr className="text-center bg-gray-100">
                <th className="py-2 px-4 border border-gray-400">BHK</th>
                <th className="py-2 px-4 border border-gray-400">
                  Unit Type
                </th>
                <th className="py-2 px-4 border border-gray-400">
                  Build-Up Area
                </th>
                <th className="py-2 px-4 border border-gray-400">
                  Price Range
                </th>
              </tr>
            </thead>

            <tbody>
              <tr className="text-center">
                <td className="py-3 px-4 border border-gray-400">2 BHK</td>
                <td className="py-3 px-4 border border-gray-400">
                  Apartment
                </td>
                <td className="py-3 px-4 border border-gray-400">
                  827 to 1105 sq.ft
                </td>
                <td className="py-3 px-4 border border-gray-400">
                  <span className="inline-block bg-red-100 text-red-600 font-bold text-sm px-4 py-2 rounded-md">
                    SOLD OUT
                  </span>
                </td>
              </tr>

              <tr className="text-center">
                <td className="py-3 px-4 border border-gray-400">3 BHK</td>
                <td className="py-3 px-4 border border-gray-400">
                  Apartment
                </td>
                <td className="py-3 px-4 border border-gray-400">
                  1375 sq.ft.
                </td>
                <td className="py-3 px-4 border border-gray-400">
                  <span className="inline-block bg-red-100 text-red-600 font-bold text-sm px-4 py-2 rounded-md">
                    SOLD OUT
                  </span>
                </td>
              </tr>
            </tbody>
          </table>

          {/* Mobile: 2 BHK */}
          <table className="w-full table lg:hidden table-auto border-2 border-opacity-40 border-gray-500">
            <tbody>
              <tr>
                <th className="p-4 border border-gray-400 text-start">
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
                  827 to 1105 sq.ft
                </td>
              </tr>

              <tr>
                <th className="p-4 border border-gray-400 text-start">
                  Price Range
                </th>
                <td className="p-4 border border-gray-400 text-start">
                  <span className="inline-block bg-red-100 text-red-600 font-bold text-sm px-3 py-2 rounded-md">
                    SOLD OUT
                  </span>
                </td>
              </tr>
            </tbody>
          </table>

          {/* Mobile: 3 BHK */}
          <table className="w-full table lg:hidden table-auto border-2 border-opacity-40 border-gray-500">
            <tbody>
              <tr>
                <th className="p-4 border border-gray-400 text-start">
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
                  1375 sq.ft.
                </td>
              </tr>

              <tr>
                <th className="p-4 border border-gray-400 text-start">
                  Price Range
                </th>
                <td className="p-4 border border-gray-400 text-start">
                  <span className="inline-block bg-red-100 text-red-600 font-bold text-sm px-3 py-2 rounded-md">
                    SOLD OUT
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
