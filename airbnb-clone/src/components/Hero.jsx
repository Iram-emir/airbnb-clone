const Hero = () => {
  return (
    <section className="pt-32 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-20 bg-white rounded-2xl">

        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Find your next stay
        </h1>

        <p className="text-gray-600 text-lg mb-8 max-w-xl">
          Search deals on hotels, homes and much more
        </p>

        <button className="bg-pink-500 hover:bg-pink-600 transition text-white px-8 py-4 rounded-xl text-lg font-medium">
          Explore nearby
        </button>

      </div>
    </section>
  );
};

export default Hero;
