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

        {/* VILLAS */}
        <div className="w-full flex flex-col gap-6 md:w-2/3">
          <h3 className="text-center text-xl md:text-2xl font-bold">
            Villas
          </h3>

          <div className="lg:border lg:border-black lg:rounded-lg overflow-hidden">
            {/* Desktop Table */}
            <table className="w-full hidden lg:table table-auto">
              <thead>
                <tr>
                  <th className="py-2 px-4 border border-gray-400">BHK</th>
                  <th className="py-2 px-4 border border-gray-400">
                    Unit Type
                  </th>
                  <th className="py-2 px-4 border border-gray-400">
                    Super Built-up Area
                  </th>
                  <th className="py-2 px-4 border border-gray-400">
                    Price
                  </th>
                </tr>

                <tr className="text-center">
                  <td className="py-2 px-4 border border-gray-400">
                    3 BHK
                  </td>
                  <td className="py-2 px-4 border border-gray-400">
                    Row Villa
                  </td>
                  <td className="py-2 px-4 border border-gray-400">
                    2420 sq.ft.
                  </td>
                  <td className="py-2 px-4 border border-gray-400">
                    Price on Request
                  </td>
                </tr>

                <tr className="text-center">
                  <td className="py-2 px-4 border border-gray-400">
                    3 BHK
                  </td>
                  <td className="py-2 px-4 border border-gray-400">
                    Individual Villa
                  </td>
                  <td className="py-2 px-4 border border-gray-400">
                    2774 sq.ft. 
                  </td>
                  <td className="py-2 px-4 border border-gray-400">
                    Price on Request
                  </td>
                </tr>

                <tr className="text-center">
                  <td className="py-2 px-4 border border-gray-400">
                    4 BHK
                  </td>
                  <td className="py-2 px-4 border border-gray-400">
                    Individual Villa
                  </td>
                  <td className="py-2 px-4 border border-gray-400">
                    3831 sq.ft. 
                  </td>
                  <td className="py-2 px-4 border border-gray-400">
                    Price on Request
                  </td>
                </tr>
              </thead>
            </table>

            {/* Mobile Tables */}
            <div className="flex flex-col gap-6 lg:hidden">
              {/* 3 BHK Row Villa */}
              <table className="w-full table-auto border-2 border-opacity-40 border-gray-500">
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
                      Row Villa
                    </td>
                  </tr>

                  <tr>
                    <th className="p-4 border border-gray-400 text-start">
                      Super Built-up Area
                    </th>
                    <td className="p-4 border border-gray-400 text-start">
                      2420 sq.ft. 
                    </td>
                  </tr>

                  <tr>
                    <th className="p-4 border border-gray-400 text-start">
                      Price
                    </th>
                    <td className="p-4 border border-gray-400 text-start">
                      Price on Request
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* 3 BHK Individual Villa */}
              <table className="w-full table-auto border-2 border-opacity-40 border-gray-500">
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
                      Individual Villa
                    </td>
                  </tr>

                  <tr>
                    <th className="p-4 border border-gray-400 text-start">
                      Super Built-up Area
                    </th>
                    <td className="p-4 border border-gray-400 text-start">
                      2774 sq.ft. 
                    </td>
                  </tr>

                  <tr>
                    <th className="p-4 border border-gray-400 text-start">
                      Price
                    </th>
                    <td className="p-4 border border-gray-400 text-start">
                      Price on Request
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* 4 BHK Individual Villa */}
              <table className="w-full table-auto border-2 border-opacity-40 border-gray-500">
                <tbody>
                  <tr>
                    <th className="p-4 border border-gray-400 text-start">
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
                      Individual Villa
                    </td>
                  </tr>

                  <tr>
                    <th className="p-4 border border-gray-400 text-start">
                      Super Built-up Area
                    </th>
                    <td className="p-4 border border-gray-400 text-start">
                      3831 sq.ft. 
                    </td>
                  </tr>

                  <tr>
                    <th className="p-4 border border-gray-400 text-start">
                      Price
                    </th>
                    <td className="p-4 border border-gray-400 text-start">
                      Price on Request
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* APARTMENTS */}
        <div className="w-full flex flex-col gap-6 md:w-2/3">
          <h3 className="text-center text-xl md:text-2xl font-bold">
            Apartments
          </h3>

          <div className="lg:border lg:border-black lg:rounded-lg overflow-hidden">
            {/* Desktop Table */}
            <table className="w-full hidden lg:table table-auto">
              <thead>
                <tr>
                  <th className="py-2 px-4 border border-gray-400">BHK</th>
                  <th className="py-2 px-4 border border-gray-400">
                    Unit Type
                  </th>
                  <th className="py-2 px-4 border border-gray-400">
                    Super Built-up Area
                  </th>
                  <th className="py-2 px-4 border border-gray-400">
                    Price
                  </th>
                </tr>

                <tr className="text-center">
                  <td className="py-2 px-4 border border-gray-400">
                    2 BHK
                  </td>
                  <td className="py-2 px-4 border border-gray-400">
                    Apartment
                  </td>
                  <td className="py-2 px-4 border border-gray-400">
                    1084 sq.ft. 
                  </td>
                  <td className="py-2 px-4 border border-gray-400">
                    Price on Request
                  </td>
                </tr>

                <tr className="text-center">
                  <td className="py-2 px-4 border border-gray-400">
                    3 BHK
                  </td>
                  <td className="py-2 px-4 border border-gray-400">
                    Apartment
                  </td>
                  <td className="py-2 px-4 border border-gray-400">
                    1481 sq.ft. 
                  </td>
                  <td className="py-2 px-4 border border-gray-400">
                    Price on Request
                  </td>
                </tr>
              </thead>
            </table>

            {/* Mobile Tables */}
            <div className="flex flex-col gap-6 lg:hidden">
              {/* 2 BHK Apartment */}
              <table className="w-full table-auto border-2 border-opacity-40 border-gray-500">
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
                      1084 sq.ft. 
                    </td>
                  </tr>

                  <tr>
                    <th className="p-4 border border-gray-400 text-start">
                      Price
                    </th>
                    <td className="p-4 border border-gray-400 text-start">
                      Price on Request
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* 3 BHK Apartment */}
              <table className="w-full table-auto border-2 border-opacity-40 border-gray-500">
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
                      1481 sq.ft. 
                    </td>
                  </tr>

                  <tr>
                    <th className="p-4 border border-gray-400 text-start">
                      Price
                    </th>
                    <td className="p-4 border border-gray-400 text-start">
                      Price on Request
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}