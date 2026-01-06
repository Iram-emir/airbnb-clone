import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Card";
import { listings } from "./data/listings";

function App() {
  return (
    <>
      <Navbar />
      <Hero />

      <div className="max-w-7xl mx-auto px-6 mt-12 grid grid-cols-4 gap-6">
        {listings.map((item) => (
          <Card
            key={item.id}
            image={item.image}
            location={item.location}
            price={item.price}
            rating={item.rating}
          />
        ))}
      </div>
    </>
  );
}

export default App;
