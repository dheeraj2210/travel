import React, { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaWhatsapp } from "react-icons/fa";
// import { toast } from "react-hot-toast"; // optional

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // toast.success("Message Sent! We'll get back to you within 24 hours.");
    alert("Message Sent! We'll get back to you within 24 hours.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const contactInfo = [
    {
      icon: <FaPhoneAlt className="text-3xl text-blue-600 mb-3" />,
      title: "Phone",
      details: "+91 98765 43210",
      link: "tel:+919876543210",
    },
    {
      icon: <FaEnvelope className="text-3xl text-blue-600 mb-3" />,
      title: "Email",
      details: "hello@wanderwheels.com",
      link: "mailto:hello@wanderwheels.com",
    },
    {
      icon: <FaMapMarkerAlt className="text-3xl text-blue-600 mb-3" />,
      title: "Address",
      details: "123 Travel Street, New Delhi, India",
      link: "#",
    },
    {
      icon: <FaClock className="text-3xl text-blue-600 mb-3" />,
      title: "Working Hours",
      details: "Mon - Sat: 9AM - 8PM",
      link: "#",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-700 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto">
          Let's Plan Your Next Trip Together!
        </p>
      </section>

      {/* Contact Info Section */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {contactInfo.map((info, index) => (
            <a
              key={index}
              href={info.link}
              className="p-6 bg-gray-50 hover:bg-blue-50 rounded-2xl text-center shadow-md hover:shadow-lg transition duration-300"
            >
              <div className="flex flex-col items-center">
                {info.icon}
                <h3 className="text-lg font-semibold mb-1">{info.title}</h3>
                <p className="text-gray-600 text-sm">{info.details}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Form + Right Column */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-gray-50 p-8 rounded-2xl shadow-md"
          >
            <h2 className="text-2xl font-semibold mb-6 text-blue-600">
              Send Us a Message
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Tell us about your travel plans..."
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition"
              >
                Send Message
              </button>
            </div>
          </form>

          {/* Map + WhatsApp + Info */}
          <div className="space-y-6">
            {/* Google Map Embed */}
            <div className="bg-gray-50 rounded-2xl shadow-md p-6 text-center">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">
                Find Us Here
              </h3>
              <div className="aspect-video rounded-lg overflow-hidden border border-gray-200 shadow-sm">
                <iframe
                  title="Google Map India"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7451766.132052338!2d68.1766452835152!3d22.351114798183615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff86dc7b6d7%3A0xdeb0b5e6ed0edc45!2sIndia!5e0!3m2!1sen!2sin!4v1698750294357!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <p className="text-sm text-gray-600 mt-4">
                Visit our office for personalized travel planning assistance
              </p>
            </div>

            {/* WhatsApp Card */}
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl shadow-md p-6 text-center">
              <FaWhatsapp className="text-5xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Chat on WhatsApp</h3>
              <p className="mb-4 opacity-90">
                Get instant responses to your queries
              </p>
              <button
                onClick={() =>
                  window.open("https://wa.me/919876543210", "_blank")
                }
                className="bg-white text-green-700 font-medium py-2 px-6 rounded-lg hover:bg-gray-100 transition"
              >
                Start WhatsApp Chat
              </button>
            </div>

            {/* Quick Response Card */}
            <div className="bg-gray-50 rounded-2xl shadow-md p-6">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">
                Quick Response
              </h3>
              <p className="text-gray-600 mb-4">
                Our travel experts are available to help you plan your perfect
                journey. We typically respond within 2 hours during business
                hours.
              </p>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                  <span>Average response time: 2 hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                  <span>24/7 emergency support available</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-100 text-center px-6">
        <h2 className="text-3xl font-bold mb-4 text-blue-700">
          Have Questions Before Reaching Out?
        </h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Check out our frequently asked questions or contact us directly for
          personalized assistance.
        </p>
        <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition">
          View FAQ
        </button>
      </section>
    </div>
  );
};

export default Contact;
