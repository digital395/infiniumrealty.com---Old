export default function () {
  return (
    <section className="price-section bg-gray-100 container mx-auto px-4 py-6 lg:min-h-[350px]">
      <div className="flex flex-col justify-center items-center gap-12">
        <div className="flex flex-col gap-4 items-center">
          <p className="subheading capitalize text-2xl md:text-5xl font-bold mb-2">
            Configuration
          </p>

          {/* <div className="flex md:flex-row flex-col gap-4 md:gap-8">
            <div className="bg-gray-300 py-2 px-4">
              Market Price - Rs.<span className="line-through">8000/Sqft</span>
            </div>
            <div className="bg-black text-white py-2 px-4">
              Infinium Price - Rs.
              <span className="">6800/Sqft</span>
            </div>
             <div className="primary-btn text-white py-2 px-4">
              Launch Offer Price - Rs.5999/Sqft
            </div> 
          </div> */}
        </div>

        <div className="w-full md:w-2/3 border border-gray-400 rounded-xl">
          <table className="w-full table-auto lg:hidden">
            <thead>
              <tr className="bg-gray-100 text-center">
                <th className="py-2 px-4 border">BHK</th>
                <th className="py-2 px-4 border">Unit Type</th>
                <th className="py-2 px-4 border">Super Built-up Area</th>
                {/* <th className="py-2 px-4 border">Price per Sqft</th> */}
                <th className="py-2 px-4 border">P Range</th>
              </tr>
            </thead>
            <tbody>
              <tr className="text-center">
                <td className="py-2 px-4 border">2 BHK</td>
                <td className="py-2 px-4 border">Apartment</td>
                <td className="py-2 px-4 border">1225 Sqft</td>
                {/* <td className="py-2 px-4 border">Rs. 6800/Sqft</td> */}
                <td className="py-2 px-4 border">Rs. 85 Lacs Onwards*</td>
              </tr>
              <tr className="text-center">
                <td className="py-2 px-4 border">3 BHK</td>
                <td className="py-2 px-4 border">Apartment</td>
                <td className="py-2 px-4 border">1520 Sqft</td>
                {/* <td className="py-2 px-4 border">Rs. 6800/Sqft</td> */}
                <td className="py-2 px-4 border">Rs. 1.10 Crs Onwards*</td>
              </tr>
            </tbody>
          </table>

          <table className="w-full hidden lg:table table-auto">
            <thead>
              <tr className="bg-gray-100 text-center">
                <th className="py-2 px-4 border">BHK</th>
                <th className="py-2 px-4 border">Unit Type</th>
                <th className="py-2 px-4 border">Super Built-up Area</th>
                {/* <th className="py-2 px-4 border">Price per Sqft</th> */}
                <th className="py-2 px-4 border">Price Range</th>
              </tr>
            </thead>
            <tbody>
              <tr className="text-center">
                <td className="py-2 px-4 border">2 BHK</td>
                <td className="py-2 px-4 border">Apartment</td>
                <td className="py-2 px-4 border">1225 Sqft</td>
                {/* <td className="py-2 px-4 border">Rs. 6800/Sqft</td> */}
                <td className="py-2 px-4 border">Rs. 85 Lacs Onwards*</td>
              </tr>
              <tr className="text-center">
                <td className="py-2 px-4 border">3 BHK</td>
                <td className="py-2 px-4 border">Apartment</td>
                <td className="py-2 px-4 border">1520 Sqft</td>
                {/* <td className="py-2 px-4 border">Rs. 6800/Sqft</td> */}
                <td className="py-2 px-4 border">Rs. 1.10 Crs Onwards*</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
