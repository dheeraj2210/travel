import React, { useState } from "react";
import { FaCar, FaMapMarkerAlt } from "react-icons/fa";
import beachImage from "../../public/hero_travel.png";
import mountainImage from "../../public/hero_travel.png";
import desertImage from "../../public/hero_travel.png";
import cityImage from "../../public/hero_travel.png";

const Destinations = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [flippedIndex, setFlippedIndex] = useState(null); // 👈 Track flipped card

  const filters = ["All", "Hill Stations", "Beach Trips", "Desert Safaris", "City Tours"];

  const destinations = [
    {
      title: "Shimla - Queen of Hills",
      category: "Hill Stations",
      image: mountainImage,
      description:
        "Experience the colonial charm and snow-capped peaks of this beautiful hill station.",
      vehicles: "Car, Jeep, Van",
      duration: "3-5 days",
      price: "From $299",
    },
    {
      title: "Goa Beaches",
      category: "Beach Trips",
      image: beachImage,
      description:
        "Pristine beaches, vibrant nightlife, and Portuguese heritage await you.",
      vehicles: "Car, Van",
      duration: "4-6 days",
      price: "From $349",
    },
    {
      title: "Rajasthan Desert",
      category: "Desert Safaris",
      image: desertImage,
      description:
        "Explore the golden dunes, royal palaces, and rich cultural heritage.",
      vehicles: "Jeep, 4x4, Bus",
      duration: "5-7 days",
      price: "From $449",
    },
    {
      title: "Mumbai City Tour",
      category: "City Tours",
      image: cityImage,
      description:
        "Discover the city of dreams with its iconic landmarks and bustling streets.",
      vehicles: "Car, Van",
      duration: "2-3 days",
      price: "From $199",
    },
    {
      title: "Manali Adventure",
      category: "Hill Stations",
      image: mountainImage,
      description:
        "Perfect for adventure seekers with trekking, rafting, and stunning valleys.",
      vehicles: "Jeep, SUV",
      duration: "4-6 days",
      price: "From $379",
    },
    {
      title: "Kerala Backwaters",
      category: "Beach Trips",
      image: beachImage,
      description:
        "Serene backwaters, lush greenery, and traditional houseboats.",
      vehicles: "Car, Van",
      duration: "5-7 days",
      price: "From $499",
    },
  ];

  const filteredDestinations =
    activeFilter === "All"
      ? destinations
      : destinations.filter((dest) => dest.category === activeFilter);

  const handleCardFlip = (index) => {
    setFlippedIndex(flippedIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">Explore Our Destinations</h1>
        <p className="text-lg max-w-2xl mx-auto">
          From serene beaches to majestic mountains, discover your next adventure.
        </p>
      </section>

      {/* Filter Buttons */}
      <section className="bg-white sticky top-16 z-30 shadow-sm py-4">
        <div className="container mx-auto px-4 flex flex-wrap justify-center gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => {
                setActiveFilter(filter);
                setFlippedIndex(null); // reset flips on filter change
              }}
              className={`px-5 py-2 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-blue-500 text-white shadow-lg"
                  : "bg-gray-200 text-gray-700 hover:bg-blue-100"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* Destination Cards */}
      <section className="py-16 container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredDestinations.map((dest, index) => (
            <div
              key={index}
              className="group perspective"
              onClick={() => handleCardFlip(index)}
            >
              {/* Card Wrapper */}
              <div
                className={`relative preserve-3d w-full h-80 cursor-pointer duration-700 transform-style-3d ${
                  flippedIndex === index ? "rotate-y-180" : ""
                }`}
              >
                {/* Front Side */}
                <div className="absolute inset-0 backface-hidden rounded-xl overflow-hidden shadow-lg">
                  <img
                    src={dest.image}
                    alt={dest.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-5 text-white">
                    <h3 className="text-2xl font-bold">{dest.title}</h3>
                    <div className="flex items-center text-sm gap-2 opacity-90">
                      <FaMapMarkerAlt />
                      <span>{dest.category}</span>
                    </div>
                    <div className="absolute top-4 right-4 bg-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
                      {dest.price}
                    </div>
                  </div>
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 rotate-y-180 backface-hidden bg-white rounded-xl shadow-lg p-5 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      {dest.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">{dest.description}</p>
                    <div className="flex items-center gap-2 text-gray-700 text-sm mb-2">
                      <FaCar className="text-blue-500" />
                      <span>{dest.vehicles}</span>
                    </div>
                    <p className="text-sm text-gray-700">
                      Duration:{" "}
                      <span className="font-semibold">{dest.duration}</span>
                    </p>
                  </div>
                  <button className="mt-5 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-all">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-orange-500 to-pink-500 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Can't Find What You're Looking For?</h2>
        <p className="text-lg mb-6 max-w-2xl mx-auto">
          We create custom travel packages tailored to your preferences. Get in touch with us!
        </p>
        <button className="bg-white text-orange-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-all">
          Request Custom Package
        </button>
      </section>
    </div>
  );
};

export default Destinations;
