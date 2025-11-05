import React from "react";
import { FaCalendarAlt, FaClock, FaArrowRight } from "react-icons/fa";
import mountainImage from "../../public/hero_travel.png";
import beachImage from "../../public/hero_travel.png";
import desertImage from "../../public/hero_travel.png";

const Blog = () => {
  const blogPosts = [
    {
      title: "10 Essential Tips for Your First Road Trip to the Himalayas",
      excerpt:
        "Planning your first mountain adventure? Here's everything you need to know for a safe and memorable journey through the majestic Himalayas.",
      image: mountainImage,
      date: "March 15, 2025",
      readTime: "5 min read",
      category: "Travel Guides",
    },
    {
      title: "Hidden Beaches of Goa: Beyond the Tourist Crowds",
      excerpt:
        "Discover the serene and untouched beaches that most tourists never find. Your guide to Goa's best-kept secrets.",
      image: beachImage,
      date: "March 10, 2025",
      readTime: "7 min read",
      category: "Travel Stories",
    },
    {
      title: "Desert Safari Essentials: What to Pack for Rajasthan",
      excerpt:
        "From the right clothing to must-have accessories, prepare yourself for an unforgettable desert adventure.",
      image: desertImage,
      date: "March 5, 2025",
      readTime: "6 min read",
      category: "Travel Tips",
    },
    {
      title: "Monsoon Magic: Best Hill Stations During the Rainy Season",
      excerpt:
        "Experience the breathtaking beauty of India's hill stations transformed by monsoon rains and mist.",
      image: mountainImage,
      date: "February 28, 2025",
      readTime: "8 min read",
      category: "Travel Guides",
    },
    {
      title: "Road Trip Photography: Capturing Your Journey",
      excerpt:
        "Expert tips on taking stunning travel photos that tell the story of your adventure.",
      image: beachImage,
      date: "February 20, 2025",
      readTime: "4 min read",
      category: "Travel Tips",
    },
    {
      title: "Family Road Trips: Making Memories with Kids",
      excerpt:
        "How to plan the perfect family road trip that keeps everyone happy and creates lasting memories.",
      image: desertImage,
      date: "February 15, 2025",
      readTime: "6 min read",
      category: "Travel Stories",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-pink-500 text-white py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">Travel Blog</h1>
        <p className="text-lg max-w-2xl mx-auto">
          Stories, guides, and tips to inspire your next adventure.
        </p>
      </section>

      {/* Featured Post */}
      <section className="py-16 container mx-auto px-4">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden grid md:grid-cols-2">
          <div className="relative h-64 md:h-auto overflow-hidden">
            <img
              src={blogPosts[0].image}
              alt={blogPosts[0].title}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            />
            <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              Featured
            </div>
          </div>
          <div className="p-8 flex flex-col justify-center">
            <div className="text-sm text-orange-600 font-semibold mb-2">
              {blogPosts[0].category}
            </div>
            <h2 className="text-3xl font-bold mb-4">{blogPosts[0].title}</h2>
            <p className="text-gray-600 mb-6">{blogPosts[0].excerpt}</p>
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
              <div className="flex items-center gap-1">
                <FaCalendarAlt />
                <span>{blogPosts[0].date}</span>
              </div>
              <div className="flex items-center gap-1">
                <FaClock />
                <span>{blogPosts[0].readTime}</span>
              </div>
            </div>
            <button className="inline-flex items-center gap-2 bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600 transition-all">
              Read More <FaArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.slice(1).map((post, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {post.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 line-clamp-2">{post.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <FaCalendarAlt />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaClock />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                <button className="w-full border border-orange-500 text-orange-500 py-2 rounded-lg hover:bg-orange-500 hover:text-white transition-all">
                  Read Article
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Subscribe to Our Travel Newsletter
          </h2>
          <p className="text-gray-600 mb-6">
            Get the latest travel stories, tips, and exclusive deals delivered to
            your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <button className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-all">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
