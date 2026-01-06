const Card = ({ image, location, price, rating }) => {
  return (
    <div className="cursor-pointer">

      {/* IMAGE BOX */}
      <div className="relative w-full aspect-square overflow-hidden rounded-xl">

        {/* Guest favourite badge */}
        <span className="absolute top-3 left-3 bg-white text-xs font-semibold px-3 py-1 rounded-full z-10">
          Guest favourite
        </span>

        {/* Image */}
        <img
          src={image}
          alt={location}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* DETAILS */}
      <div className="mt-2 space-y-1">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-sm">{location}</h3>
          <span className="text-sm">⭐ {rating}</span>
        </div>

        <p className="text-sm text-gray-500">₹{price} per night</p>
      </div>

    </div>
  );
};

export default Card;
