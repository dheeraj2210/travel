import React from "react";
import { FaAward, FaHeart, FaShieldAlt, FaUsers } from "react-icons/fa";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const About = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  const values = [
    {
      icon: <FaHeart className="h-10 w-10 text-blue-600 mb-4" />,
      title: "Passion for Travel",
      description: "We believe every journey should be an unforgettable story worth sharing.",
    },
    {
      icon: <FaShieldAlt className="h-10 w-10 text-blue-600 mb-4" />,
      title: "Safety First",
      description: "Your safety is our top priority with well-maintained vehicles and trained drivers.",
    },
    {
      icon: <FaUsers className="h-10 w-10 text-blue-600 mb-4" />,
      title: "Customer-Centric",
      description: "We tailor every experience to match your unique travel dreams.",
    },
    {
      icon: <FaAward className="h-10 w-10 text-blue-600 mb-4" />,
      title: "Excellence",
      description: "Committed to delivering premium service that exceeds expectations.",
    },
  ];

  const team = [
    {
      name: "Rajesh Kumar",
      role: "Founder & CEO",
      bio: "20+ years of experience in the travel industry with a passion for creating memorable journeys.",
    },
    {
      name: "Priya Sharma",
      role: "Head of Operations",
      bio: "Ensures every trip runs smoothly with meticulous planning and customer care.",
    },
    {
      name: "Amit Patel",
      role: "Fleet Manager",
      bio: "Maintains our premium vehicle fleet to the highest standards of comfort and safety.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Our Story</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Creating unforgettable road journeys for over a decade
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold mb-6 text-gray-800">Our Mission</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            At WanderWheels, we believe that the journey is just as important as the destination. 
            Since 2010, we've been dedicated to creating extraordinary road travel experiences 
            that connect people with breathtaking landscapes, rich cultures, and unforgettable memories.
          </p>
        </div>

        <div className="max-w-4xl mx-auto text-gray-600 space-y-6">
          <p>
            What started as a small family business with just three vehicles has grown into a 
            trusted travel partner for thousands of adventurers. Our founder, Rajesh Kumar, had 
            a simple dream: to share the joy of road travel and help people discover the hidden 
            gems of our beautiful country.
          </p>
          <p>
            Today, we operate a fleet of over 200 premium vehicles, from cozy cars for couples 
            to spacious buses for large groups. But despite our growth, we've never lost sight 
            of what matters most: treating every traveler like family and ensuring every journey 
            is filled with comfort, safety, and wonder.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8 text-gray-800">Our Values</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            The principles that guide every journey we create
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
              >
                {val.icon}
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{val.title}</h3>
                <p className="text-gray-600">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        ref={ref}
        className="py-24 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white"
      >
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 tracking-tight">
            Our Milestones
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
            <div className="space-y-3">
              <div className="text-6xl font-extrabold">
                {inView && <CountUp end={15} duration={3} />}+
              </div>
              <div className="text-lg opacity-90 font-medium">Years of Service</div>
            </div>
            <div className="space-y-3">
              <div className="text-6xl font-extrabold">
                {inView && <CountUp end={100} duration={3.5} />}k+
              </div>
              <div className="text-lg opacity-90 font-medium">Happy Travelers</div>
            </div>
            <div className="space-y-3">
              <div className="text-6xl font-extrabold">
                {inView && <CountUp end={250} duration={3} />}+
              </div>
              <div className="text-lg opacity-90 font-medium">Destinations Covered</div>
            </div>
            <div className="space-y-3">
              <div className="text-6xl font-extrabold">
                {inView && <CountUp end={500} duration={3} />}+
              </div>
              <div className="text-lg opacity-90 font-medium">Luxury Vehicles</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gray-800">Meet Our Team</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            The passionate people behind your perfect journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-xl transition-all duration-300"
            >
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold">
                {member.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <h3 className="font-semibold text-xl mb-2 text-gray-800">{member.name}</h3>
              <p className="text-blue-600 font-medium mb-3">{member.role}</p>
              <p className="text-gray-600 text-sm">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">ISO Certified</div>
              <p className="text-sm text-gray-600">Quality Management</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">4.9/5</div>
              <p className="text-sm text-gray-600">Customer Rating</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
              <p className="text-sm text-gray-600">Customer Support</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
              <p className="text-sm text-gray-600">Safe & Insured</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
