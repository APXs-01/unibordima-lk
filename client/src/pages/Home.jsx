import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch, FiMapPin, FiStar, FiCheckCircle } from 'react-icons/fi';

const Home = () => {
  const features = [
    {
      icon: FiSearch,
      title: 'Easy Search',
      description: 'Find boarding places with advanced filters by price, location, and amenities'
    },
    {
      icon: FiMapPin,
      title: 'Location-Based',
      description: 'See exact locations on Google Maps and calculate distance to your university'
    },
    {
      icon: FiStar,
      title: 'Verified Reviews',
      description: 'Read genuine reviews from students and make informed decisions'
    },
    {
      icon: FiCheckCircle,
      title: 'Instant Contact',
      description: 'Connect with landlords directly via WhatsApp with one click'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="animated-gradient min-h-screen flex items-center justify-center text-white px-4">
        <div className="text-center max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Find Your Perfect <br />
            <span className="text-yellow-300">University Boarding</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl mb-8 text-gray-100"
          >
            Discover affordable, safe, and convenient accommodation near your university
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link 
              to="/listings" 
              className="bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-200"
            >
              Browse Listings
            </Link>
            <Link 
              to="/list-with-us" 
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary-600 transition-all duration-200"
            >
              List Your Property
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
              Why Choose UniBordima?
            </h2>
            <p className="text-gray-600 text-lg">
              The easiest way to find your next boarding place
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-primary-50 to-secondary-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 card-hover"
                >
                  <div className="bg-gradient-to-r from-primary-600 to-secondary-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-600 py-20 px-4 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Ready to Find Your New Home?
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              Join thousands of students who found their perfect boarding place
            </p>
            <Link 
              to="/register" 
              className="bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-200 inline-block"
            >
              Get Started for Free
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
