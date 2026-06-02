import Image from "next/image";

export default function () {
  return (
    <section className="price-section bg-gray-100 container mx-auto px-4 py-6 lg:min-h-[400px]">
      <div className="flex flex-col justify-center items-center gap-6 md:gap-12">
        <div className="flex flex-col items-center gap-2 py-2 px-4">
          {/* <p className="bg-black text-white py-2 px-4">
          Infinium Price - Rs.
          <span className="">45 Lacs Onwards*</span>
        </p> */}
          <p className="subheading capitalize text-2xl md:text-5xl font-bold mb-2">
            Configuration
          </p>
          {/* <div className="flex md:flex-row flex-col gap-4 md:gap-8">
            <div className="bg-gray-300 py-2 px-4">
            Market Price - Rs.<span className="price--line-through">7500/-* per sq.ft</span>
            </div>
            <div className="bg-black text-white py-2 px-4">
            Infinium Price - Rs.
              <span className="">6000/-* per sq.ft</span>
            </div>
            {/* <div className="primary-btn text-white py-2 px-4">
              Launch Offer Price - Rs.7500/Sqft
            </div> 
          </div> */}
        </div>

        <div className="w-full flex flex-col gap-6 md:w-2/3 lg:border lg:border-black lg:rounded-lg overflow-hidden">
          <table className="w-full hidden lg:table table-auto">
            <thead>
              <tr>
                <th className="py-2 px-4 border border-gray-400">BHK</th>
                <th className="py-2 px-4 border border-gray-400">Unit Type</th>
                <th className="py-2 px-4 border border-gray-400">
                  Build-Up Area
                </th>
                {/* <th className="py-2 px-4 border border-gray-400">Price per Sqft</th> */}
                <th className="py-2 px-4 border border-gray-400">
                  Price Range
                </th>
              </tr>
              <tr className="text-center">
                <td className="py-2 px-4 border border-gray-400">2 BHK</td>
                <td className="py-2 px-4 border border-gray-400">Apartment</td>
                <td className="py-2 px-4 border border-gray-400">
                  827 to 1105 sq.ft
                </td>
                {/* <td className="py-2 px-4 border border-gray-400">Rs. 6000/Sq.ft</td> */}
                <td className="py-2 px-4 border border-gray-400">
                  Rs.80 Lacs Onwards*
                </td>
              </tr>
              <tr className="text-center">
                <td className="py-2 px-4 border border-gray-400">3 BHK</td>
                <td className="py-2 px-4 border border-gray-400">Apartment</td>
                <td className="py-2 px-4 border border-gray-400">
                  1375 sq.ft.
                </td>
                {/* <td className="py-2 px-4 border border-gray-400">Rs. 6000/Sq.ft</td> */}
                <td className="py-2 px-4 border border-gray-400">
                  Rs.89 Lacs Onwards*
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
                  827 to 1105 sq.ft
                </td>
              </tr>
              {/* <tr>
                <th className="p-4 border border-gray-400 text-start">
                Price per Sqft
                </th>
                <td className="p-4 border border-gray-400 text-start">
                Rs. 6000/Sq.ft
                </td>
              </tr> */}
              <tr>
                <th className="p-4 border border-gray-400 text-start">
                  Price Range
                </th>
                <td className="p-4 border border-gray-400 text-start">
                  Rs.80 Lacs Onwards*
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
                  1375 sq.ft.
                </td>
              </tr>
              {/* <tr>
                <th className="p-4 border border-gray-400 text-start">
                Price per Sqft
                </th>
                <td className="p-4 border border-gray-400 text-start">
                Rs. 6000/Sq.ft
                </td>
              </tr> */}
              <tr>
                <th className="p-4 border border-gray-400 text-start">
                  Price Range
                </th>
                <td className="p-4 border border-gray-400 text-start">
                  Rs.89 Lacs Onwards*
                </td>
              </tr>
            </thead>
          </table>
        </div>
      </div>
    </section>
  );
}
