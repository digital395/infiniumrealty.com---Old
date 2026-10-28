
export default function () {
  return (
    <section className="price-section bg-gray-100 container mx-auto px-4 py-6 lg:min-h-[350px]">
      <div className="flex flex-col justify-center items-center gap-12">
        <div className="flex flex-col gap-4 items-center">
          <p className="subheading capitalize text-2xl md:text-5xl font-bold mb-2">
            Configuration
          </p>
        </div>

        <div className="w-full md:w-2/3 border border-gray-400 rounded-xl overflow-hidden">
          {/* Mobile Table */}
          <table className="w-full table-auto lg:hidden">
            <thead>
              <tr className="bg-gray-100 text-center">
                <th className="py-2 px-4 border border-gray-400">BHK</th>
                <th className="py-2 px-4 border border-gray-400">Unit Type</th>
                <th className="py-2 px-4 border border-gray-400">
                  Super Built-up Area
                </th>
                <th className="py-2 px-4 border border-gray-400">
                  Price Range
                </th>
              </tr>
            </thead>

            <tbody>
              <tr className="text-center">
                <td className="py-2 px-4 border border-gray-400">2 BHK</td>
                <td className="py-2 px-4 border border-gray-400">Apartment</td>
                <td className="py-2 px-4 border border-gray-400">1225 Sqft</td>
                <td className="py-2 px-4 border border-gray-400">
                  <span className="inline-block bg-red-100 text-red-600 font-bold text-xs md:text-sm px-3 py-2 rounded-md whitespace-nowrap">
                    SOLD OUT
                  </span>
                </td>
              </tr>

              <tr className="text-center">
                <td className="py-2 px-4 border border-gray-400">3 BHK</td>
                <td className="py-2 px-4 border border-gray-400">Apartment</td>
                <td className="py-2 px-4 border border-gray-400">1520 Sqft</td>
                <td className="py-2 px-4 border border-gray-400">
                  <span className="inline-block bg-red-100 text-red-600 font-bold text-xs md:text-sm px-3 py-2 rounded-md whitespace-nowrap">
                    SOLD OUT
                  </span>
                </td>
              </tr>
            </tbody>
          </table>

          {/* Desktop Table */}
          <table className="w-full hidden lg:table table-auto">
            <thead>
              <tr className="bg-gray-100 text-center">
                <th className="py-2 px-4 border border-gray-400">BHK</th>
                <th className="py-2 px-4 border border-gray-400">Unit Type</th>
                <th className="py-2 px-4 border border-gray-400">
                  Super Built-up Area
                </th>
                <th className="py-2 px-4 border border-gray-400">
                  Price Range
                </th>
              </tr>
            </thead>

            <tbody>
              <tr className="text-center">
                <td className="py-2 px-4 border border-gray-400">2 BHK</td>
                <td className="py-2 px-4 border border-gray-400">Apartment</td>
                <td className="py-2 px-4 border border-gray-400">1225 Sqft</td>
                <td className="py-2 px-4 border border-gray-400">
                  <span className="inline-block bg-red-100 text-red-600 font-bold text-sm px-4 py-2 rounded-md">
                    SOLD OUT
                  </span>
                </td>
              </tr>

              <tr className="text-center">
                <td className="py-2 px-4 border border-gray-400">3 BHK</td>
                <td className="py-2 px-4 border border-gray-400">Apartment</td>
                <td className="py-2 px-4 border border-gray-400">1520 Sqft</td>
                <td className="py-2 px-4 border border-gray-400">
                  <span className="inline-block bg-red-100 text-red-600 font-bold text-sm px-4 py-2 rounded-md">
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
