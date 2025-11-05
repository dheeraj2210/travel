import React from "react";
import { Link } from "react-router-dom";
import {
  FaStar,
  FaCar,
  FaBus,
  FaMotorcycle,
  FaMountain,
} from "react-icons/fa";

import heroImage from "../../public/hero_travel.png";

const Home = () => {
  const featuredDestinations = [
    {
      title: "Tropical Beach Paradise",
      image: heroImage,
      description: "Crystal clear waters and golden sands await your arrival.",
      vehicles: "Car, Van",
    },
    {
      title: "Majestic Mountain Trails",
      image: heroImage,
      description: "Find peace among the clouds and scenic peaks.",
      vehicles: "Jeep, SUV",
    },
    {
      title: "Desert Safari Adventure",
      image: heroImage,
      description: "Golden dunes, sunset drives, and unforgettable moments.",
      vehicles: "4x4, Bus",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      text: "WanderWheels made our family trip flawless! The drive through the hills was magical.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      text: "Top-tier service, clean rides, and scenic routes — I couldn’t have asked for more!",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      text: "The desert safari was beyond incredible. Highly recommend their team!",
      rating: 5,
    },
  ];

  const vehicles = [
    { name: "Premium Cars", icon: FaCar, description: "Ideal for 2–4 passengers" },
    { name: "Jeeps & SUVs", icon: FaMountain, description: "Perfect for off-road & hills" },
    { name: "Luxury Vans", icon: FaMotorcycle, description: "Spacious & comfortable rides" },
    { name: "Tour Buses", icon: FaBus, description: "Travel together in comfort" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-100 text-gray-800">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-700"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
        </div>

        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight drop-shadow-lg">
            Your Journey, Our Drive
          </h1>
          <p className="mt-6 text-lg md:text-2xl opacity-90 max-w-2xl mx-auto">
            Discover world-class destinations with our premium travel vehicles.
          </p>
          <Link to="/destinations">
            <button className="mt-8 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 px-8 py-4 rounded-full text-lg font-semibold shadow-lg transition-all duration-300 transform hover:scale-105">
              Book Your Ride Now
            </button>
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white/80 backdrop-blur-sm shadow-inner">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { number: "12+", label: "Years of Experience" },
            { number: "50K+", label: "Happy Travelers" },
            { number: "100+", label: "Destinations Covered" },
            { number: "200+", label: "Luxury Vehicles" },
          ].map((stat, i) => (
            <div key={i} className="transition-transform hover:scale-105">
              <h3 className="text-4xl font-extrabold text-blue-600">{stat.number}</h3>
              <p className="text-gray-600 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-3">Featured Destinations</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore handpicked locations designed for your next unforgettable journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featuredDestinations.map((dest, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2"
            >
              <div className="relative h-64">
                <img
                  src={dest.image}
                  alt={dest.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-5 left-5 text-white">
                  <h3 className="text-2xl font-bold">{dest.title}</h3>
                  <p className="flex items-center gap-2 text-sm opacity-90 mt-1">
                    <FaCar /> {dest.vehicles}
                  </p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4">{dest.description}</p>
                <Link to="/destinations">
                  <button className="w-full bg-transparent border-2 border-blue-600 text-blue-600 px-4 py-2 rounded-full hover:bg-blue-600 hover:text-white transition">
                    Explore More
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Fleet Section */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-blue-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Our Fleet</h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            Travel in comfort and style with our diverse range of vehicles.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {vehicles.map((vehicle, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2"
              >
                <vehicle.icon className="text-blue-600 text-5xl mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-2">{vehicle.name}</h3>
                <p className="text-gray-500 text-sm">{vehicle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-3">What Our Travelers Say</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from those who’ve journeyed with WanderWheels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
            >
              <div className="flex gap-1 mb-3 text-yellow-400 justify-center">
                {[...Array(t.rating)].map((_, idx) => (
                  <FaStar key={idx} />
                ))}
              </div>
              <p className="italic text-gray-700 mb-4">"{t.text}"</p>
              <p className="font-semibold text-blue-600">— {t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-center px-6">
        <h2 className="text-4xl font-bold mb-6">
          Ready for Your Next Adventure?
        </h2>
        <p className="text-lg mb-10 max-w-2xl mx-auto opacity-90">
          Let’s make your dream journey happen. Book now and hit the road with us!
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/contact">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition">
              Contact Us
            </button>
          </Link>
          <Link to="/destinations">
            <button className="border-2 border-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-blue-600 transition">
              View All Destinations
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
