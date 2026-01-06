const SearchBar = () => {
  return (
    <div className="w-full bg-gray-100 py-16 mt-20">
      <div className="max-w-7xl mx-auto px-10">
        <div className="bg-white rounded-2xl shadow-lg p-12 flex flex-col md:flex-row items-center gap-10">
          
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-4">
              Find your next stay
            </h1>
            <p className="text-gray-600 mb-6">
              Search low prices on hotels, homes and much more
            </p>

            <button className="bg-pink-500 text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-pink-600">
              Explore nearby
            </button>
          </div>

          <div className="flex-1">
            <input
              type="text"
              placeholder="Start your search"
              className="w-full border rounded-full px-6 py-4 outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default SearchBar;
