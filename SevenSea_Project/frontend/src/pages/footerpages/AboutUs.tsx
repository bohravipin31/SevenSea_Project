import React, { useEffect } from 'react';
import { FaGlobe, FaUsers, FaRegLightbulb, FaHandshake, FaAward, FaHistory } from 'react-icons/fa';

const AboutUs: React.FC = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Team members
  const teamMembers = [
    {
      name: 'SevenSea Leadership',
      role: 'Management Team',
      bio: 'Our experienced leadership team brings together expertise in travel, technology, and customer service to deliver exceptional travel experiences.',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero Section with Background Image */}
      <div className="relative h-[60vh] overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url("/images/hero/about-hero.jpg")',
            height: '120%',
            top: '-10%'
          }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-transparent" />
        
        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-center items-center px-4 text-center">
          <h1 className="text-4xl md:text-6xl text-white font-light mb-6">
            About SevenSea
          </h1>
          <p className="text-xl text-white/80 max-w-3xl">
            We're on a mission to make travel accessible, enjoyable, and memorable for everyone around the world
          </p>
        </div>

        {/* Blending bottom section */}
        <div 
          className="absolute inset-x-0 bottom-0 z-20" 
          style={{
            height: '30%',
            background: 'linear-gradient(to bottom, transparent 0%, rgba(243, 244, 246, 0.5) 50%, rgb(243, 244, 246) 100%)',
            backdropFilter: 'blur(1px)'
          }}
        />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-16 -mt-32 relative z-30">
        {/* Our Story */}
        <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 mb-8">
          <div className="flex items-center mb-4">
            <div className="mr-3 text-xl text-blue-600">
              <FaHistory />
            </div>
            <h2 className="text-2xl font-medium text-gray-800">Our Story</h2>
          </div>
          <div className="text-gray-600 space-y-4">
            <p>
              SevenSea began with a simple idea: travel should be accessible to everyone. Today, we've grown into a comprehensive travel booking platform serving travelers in over 100 countries.
            </p>
            <p>
              Our name "SevenSea" represents our commitment to helping you explore all corners of the globe - across the seven seas. We believe that travel is more than just moving from one place to another; it's about creating meaningful experiences, understanding different cultures, and making lifelong memories.
            </p>
          </div>
        </div>
        
        {/* Our Mission */}
        <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 mb-8">
          <div className="flex items-center mb-4">
            <div className="mr-3 text-xl text-blue-600">
              <FaRegLightbulb />
            </div>
            <h2 className="text-2xl font-medium text-gray-800">Our Mission</h2>
          </div>
          <div className="text-gray-600 space-y-4">
            <p>
              At SevenSea, our mission is to empower travelers by providing them with the tools, resources, and support they need to explore the world confidently and responsibly.
            </p>
            <p>
              We strive to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Make travel accessible to people of all backgrounds and budgets</li>
              <li>Simplify the booking process with intuitive technology and transparent pricing</li>
              <li>Support local communities and sustainable tourism practices</li>
              <li>Provide exceptional customer service at every stage of the journey</li>
              <li>Continuously innovate to meet the evolving needs of modern travelers</li>
            </ul>
          </div>
        </div>
        
        {/* Our Values */}
        <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 mb-8">
          <div className="flex items-center mb-4">
            <div className="mr-3 text-xl text-blue-600">
              <FaHandshake />
            </div>
            <h2 className="text-2xl font-medium text-gray-800">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-5 rounded-lg">
              <h3 className="text-xl font-medium mb-3 text-blue-700">Accessibility</h3>
              <p className="text-gray-600">
                We believe travel should be for everyone. We work tirelessly to offer options for all budgets and needs.
              </p>
            </div>
            <div className="bg-gray-50 p-5 rounded-lg">
              <h3 className="text-xl font-medium mb-3 text-blue-700">Transparency</h3>
              <p className="text-gray-600">
                We provide clear, honest information about all our services, with no hidden fees or misleading offers.
              </p>
            </div>
            <div className="bg-gray-50 p-5 rounded-lg">
              <h3 className="text-xl font-medium mb-3 text-blue-700">Innovation</h3>
              <p className="text-gray-600">
                We constantly evolve our platform with new technologies and features to make your travel planning experience better.
              </p>
            </div>
          </div>
        </div>
        
        {/* Contact Section */}
        <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 mt-10">
          <h2 className="text-2xl font-medium mb-4 text-gray-800">Get in Touch</h2>
          <p className="text-gray-600 mb-6">
            We'd love to hear from you! If you have any questions, suggestions, or partnership inquiries, please reach out to us at:
          </p>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="font-medium mb-2">SevenSea Headquarters</p>
            <p>Email: contact@sevensea.com</p>
            <p>Address: 123 Travel Street, Destination City, 10001</p>
            <p>Phone: +1 (555) 123-4567</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs; 