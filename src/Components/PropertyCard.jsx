import { motion } from "framer-motion";
import {
  Heart,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Star,
} from "lucide-react";

const PropertyCard = ({ property }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35 }}
      className="
        group
        overflow-hidden
        rounded-3xl
        bg-white
        shadow-lg
        hover:shadow-2xl
        transition-all
        duration-500
        border
        border-gray-100
      "
    >
      {/* Image */}
      <div className="relative overflow-hidden">

        <img
          src={property.image}
          alt={property.title}
          className="
            h-60
            sm:h-72
            lg:h-72
            w-full
            object-cover
            transition-transform
            duration-700
            group-hover:scale-110
          "
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />

        {/* Badge */}
        <span
          className="
            absolute
            left-4
            top-4
            rounded-full
            bg-gradient-to-r
            from-blue-600
            to-cyan-500
            px-4
            py-2
            text-xs
            sm:text-sm
            font-semibold
            text-white
            shadow-lg
          "
        >
          For Sale
        </span>

        {/* Wishlist */}
        <button
          className="
            absolute
            right-4
            top-4
            w-11
            h-11
            rounded-full
            bg-white
            flex
            items-center
            justify-center
            shadow-xl
            hover:bg-red-500
            hover:text-white
            transition
          "
        >
          <Heart size={18} />
        </button>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6">

        {/* Title */}
        <div className="flex justify-between items-start gap-3">

          <h3
            className="
              text-xl
              font-bold
              text-gray-900
              line-clamp-2
            "
          >
            {property.title}
          </h3>

          <div className="flex items-center gap-1 shrink-0">

            <Star
              size={16}
              fill="#FFD700"
              color="#FFD700"
            />

            <span className="font-semibold text-sm">
              {property.rating}
            </span>

          </div>

        </div>

        {/* Location */}
        <div className="mt-3 flex items-center gap-2 text-gray-500 text-sm">

          <MapPin
            size={17}
            className="text-blue-600"
          />

          <span>{property.location}</span>

        </div>

        {/* Price */}
        <h2
          className="
            mt-5
            text-2xl
            sm:text-3xl
            font-extrabold
            text-blue-600
          "
        >
          {property.price}
        </h2>

        {/* Divider */}
        <div className="my-6 border-t border-gray-200" />

        {/* Property Details */}
        <div
          className="
            grid
            grid-cols-3
            gap-4
            text-center
          "
        >

          <div className="flex flex-col items-center gap-2">

            <BedDouble
              size={20}
              className="text-blue-600"
            />

            <span className="text-xs sm:text-sm text-gray-600">
              {property.beds} Beds
            </span>

          </div>

          <div className="flex flex-col items-center gap-2">

            <Bath
              size={20}
              className="text-cyan-600"
            />

            <span className="text-xs sm:text-sm text-gray-600">
              {property.baths} Baths
            </span>

          </div>

          <div className="flex flex-col items-center gap-2">

            <Maximize2
              size={20}
              className="text-orange-500"
            />

            <span className="text-xs sm:text-sm text-gray-600">
              {property.area}
            </span>

          </div>

        </div>

        {/* Button */}
        <button
          className="
            mt-8
            w-full
            rounded-2xl
            bg-gradient-to-r
            from-blue-600
            to-cyan-500
            py-4
            text-white
            font-semibold
            shadow-lg
            hover:scale-[1.02]
            transition-all
            duration-300
          "
        >
          View Details
        </button>

      </div>
    </motion.div>
  );
};

export default PropertyCard;