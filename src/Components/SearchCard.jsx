import {
  MapPin,
  Building2,
  IndianRupee,
  Search,
} from "lucide-react";

const SearchCard = () => {
  return (
    <div className="mx-auto w-full max-w-[1600px]">
      <div className="bg-white/95 backdrop-blur-xl rounded-[30px] shadow-2xl border border-white/40 p-4 md:p-6">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

          {/* Location */}

          <div className="group flex items-center gap-4 border border-gray-200 rounded-2xl p-5 hover:border-blue-500 transition">

            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
              <MapPin className="text-blue-600" />
            </div>

            <div className="flex-1">

              <p className="text-sm text-gray-500">
                Location
              </p>

              <select className="w-full outline-none font-semibold bg-transparent cursor-pointer">
                <option>Hyderabad</option>
                <option>Bangalore</option>
                <option>Mumbai</option>
                <option>Delhi</option>
              </select>

            </div>

          </div>

          {/* Property */}

          <div className="group flex items-center gap-4 border border-gray-200 rounded-2xl p-5 hover:border-blue-500 transition">

            <div className="w-12 h-12 rounded-xl bg-cyan-100 flex items-center justify-center">
              <Building2 className="text-cyan-600" />
            </div>

            <div className="flex-1">

              <p className="text-sm text-gray-500">
                Property
              </p>

              <select className="w-full outline-none font-semibold bg-transparent cursor-pointer">
                <option>Villa</option>
                <option>Apartment</option>
                <option>Penthouse</option>
                <option>Studio</option>
              </select>

            </div>

          </div>

          {/* Budget */}

          <div className="group flex items-center gap-4 border border-gray-200 rounded-2xl p-5 hover:border-blue-500 transition">

            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
              <IndianRupee className="text-orange-500" />
            </div>

            <div className="flex-1">

              <p className="text-sm text-gray-500">
                Budget
              </p>

              <select className="w-full outline-none font-semibold bg-transparent cursor-pointer">
                <option>₹50L - ₹1Cr</option>
                <option>₹1Cr - ₹2Cr</option>
                <option>₹2Cr - ₹5Cr</option>
                <option>₹5Cr+</option>
              </select>

            </div>

          </div>

          {/* Button */}

          <button
            className="
            h-full
            rounded-2xl
            bg-gradient-to-r
            from-blue-600
            to-cyan-500
            text-white
            font-semibold
            flex
            items-center
            justify-center
            gap-3
            hover:scale-105
            transition
            duration-300
            shadow-xl
            py-5
            "
          >
            <Search size={22} />

            Search Property
          </button>

        </div>

      </div>
    </div>
  );
};

export default SearchCard;
