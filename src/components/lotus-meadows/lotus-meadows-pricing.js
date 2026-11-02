import Image from "next/image";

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
          <table className="w-full hidden lg:table table-auto">
            <thead>
              <tr>
                <th className="py-2 px-4 border border-gray-400">BHK</th>
                <th className="py-2 px-4 border border-gray-400">Unit Type</th>
                <th className="py-2 px-4 border border-gray-400">
                  Super Built-up Area
                </th>

                <th className="py-2 px-4 border border-gray-400">Price</th>
              </tr>
              <tr className="text-center">
                <td className="py-2 px-4 border border-gray-400">3 BHK</td>
                <td className="py-2 px-4 border border-gray-400">Villa</td>
                <td className="py-2 px-4 border border-gray-400">2247 sq.ft</td>

                <td className="py-2 px-4 border border-gray-400">
                  Rs.2.59 Crs Onwards*
                </td>
              </tr>
              <tr className="text-center">
                <td className="py-2 px-4 border border-gray-400">4 BHK</td>
                <td className="py-2 px-4 border border-gray-400">Villa</td>
                <td className="py-2 px-4 border border-gray-400">3363 sq.ft</td>

                <td className="py-2 px-4 border border-gray-400">
                  Rs.2.75 Crs Onwards*
                </td>
              </tr>
            </thead>
          </table>
          <table className="w-full table lg:hidden table-auto border-2 border-opacity-40 border-gray-500">
            <thead>
              <tr>
                <th className="p-4 border border-gray-400 text-start overflow-hidden">
                  BHK
                </th>
                <td className="p-4 border border-gray-400 text-start">3 BHK</td>
              </tr>
              <tr>
                <th className="p-4 border border-gray-400 text-start">
                  Unit Type
                </th>
                <td className="p-4 border border-gray-400 text-start">Villa</td>
              </tr>

              <tr>
                <th className="p-4 border border-gray-400 text-start">
                  Super Built-up Area
                </th>
                <td className="p-4 border border-gray-400 text-start">
                  2247 sq.ft
                </td>
              </tr>

              <tr>
                <th className="p-4 border border-gray-400 text-start">Price</th>
                <td className="p-4 border border-gray-400 text-start">
                  Rs.2.59 Crs Onwards*
                </td>
              </tr>
            </thead>
          </table>
          <table className="w-full table lg:hidden table-auto border-2 border-opacity-40 border-gray-500">
            <thead>
              <tr>
                <th className="p-4 border border-gray-400 text-start">BHK</th>
                <td className="p-4 border border-gray-400 text-start">4 BHK</td>
              </tr>
              <tr>
                <th className="p-4 border border-gray-400 text-start">
                  Unit Type
                </th>
                <td className="p-4 border border-gray-400 text-start">Villa</td>
              </tr>

              <tr>
                <th className="p-4 border border-gray-400 text-start">
                  Super Built-up Area
                </th>
                <td className="p-4 border border-gray-400 text-start">
                  3363 sq.ft
                </td>
              </tr>

              <tr>
                <th className="p-4 border border-gray-400 text-start">Price</th>
                <td className="p-4 border border-gray-400 text-start">
                  Rs.2.75 Crs Onwards*
                </td>
              </tr>
            </thead>
          </table>
        </div>

        <div className="w-full flex flex-col gap-6 md:w-2/3 lg:border lg:border-black lg:rounded-lg overflow-hidden">
          <table className="w-full hidden lg:table table-auto">
            <thead>
              <tr>
                <th className="py-2 px-4 border border-gray-400">BHK</th>
                <th className="py-2 px-4 border border-gray-400">Unit Type</th>
                <th className="py-2 px-4 border border-gray-400">
                  Super Built-up Area
                </th>

                <th className="py-2 px-4 border border-gray-400">
                  Price Range
                </th>
              </tr>
              <tr className="text-center">
                <td className="py-2 px-4 border border-gray-400">2 BHK</td>
                <td className="py-2 px-4 border border-gray-400">Apartment</td>
                <td className="py-2 px-4 border border-gray-400">1380 sq.ft</td>

                <td className="py-2 px-4 border border-gray-400">
                  Rs.99 Lacs Onwards*
                </td>
              </tr>
            <tr className="text-center">
  <td className="py-2 px-4 border border-gray-400">3 BHK</td>
  <td className="py-2 px-4 border border-gray-400">Apartment</td>
  <td className="py-2 px-4 border border-gray-400">2431 sq.ft</td>
  <td className="py-2 px-4 border border-gray-400">
    <span className="inline-block bg-red-100 text-red-600 font-bold text-xs md:text-sm px-3 py-2 rounded-md whitespace-nowrap">
      SOLD OUT
    </span>
  </td>
</tr>
            </thead>
          </table>
          <table className="w-full table lg:hidden table-auto border-2 border-opacity-40 border-gray-500">
            <thead>
              <tr>
                <th className="p-4 border border-gray-400 text-start overflow-hidden">
                  BHK
                </th>
                <td className="p-4 border border-gray-400 text-start">2 BHK</td>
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
                  1380 sq.ft
                </td>
              </tr>

              <tr>
                <th className="p-4 border border-gray-400 text-start">
                  Price Range
                </th>
                <td className="p-4 border border-gray-400 text-start">
                  Rs.99 Lacs Onwards*
                </td>
              </tr>
            </thead>
          </table>
          <table className="w-full table lg:hidden table-auto border-2 border-opacity-40 border-gray-500">
            <thead>
              <tr>
                <th className="p-4 border border-gray-400 text-start">BHK</th>
                <td className="p-4 border border-gray-400 text-start">3 BHK</td>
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
                  2431 sq.ft
                </td>
              </tr>

              <tr>
                <th className="p-4 border border-gray-400 text-start">
                  Price Range
                </th>
                <td className="p-4 border border-gray-400 text-start">
                <span className="inline-block bg-red-100 text-red-600 font-bold text-xs md:text-sm px-3 py-2 rounded-md whitespace-nowrap">
      SOLD OUT
    </span>
                </td>
              </tr>
            </thead>
          </table>
        </div>
      </div>
    </section>
  );
}
