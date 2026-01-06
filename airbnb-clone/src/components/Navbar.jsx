const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-white border-b z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-3xl font-extrabold text-pink-500 cursor-pointer">
          airbnb
        </h1>

        {/* Menu */}
        <nav className="flex gap-10 text-sm font-medium">
          <span className="border-b-2 border-black pb-1 cursor-pointer">
            Homes
          </span>
          <span className="text-gray-500 hover:text-black cursor-pointer">
            Experiences
          </span>
          <span className="text-gray-500 hover:text-black cursor-pointer">
            Services
          </span>
        </nav>

        {/* Right */}
        <div className="flex items-center gap-4">
          <span className="text-sm cursor-pointer">Become a host</span>
          <button className="border px-4 py-2 rounded-full text-sm">
            Login
          </button>
        </div>

      </div>
    </header>
  );
};

export default Navbar;
