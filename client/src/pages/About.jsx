import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
        >
          <h1 className="text-4xl font-bold gradient-text mb-6">
            About UniBordima.lk
          </h1>

          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p className="text-lg">
              UniBordima.lk is a student-run platform designed to help university students
              find safe, affordable, and convenient boarding accommodations near their campuses.
            </p>

            <p>
              We understand the challenges students face when searching for boarding places -
              from verifying authenticity to comparing prices and locations. That's why we
              created a centralized platform where students can browse verified listings,
              read authentic reviews, and connect directly with landlords.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Our Mission
            </h2>
            <p>
              To simplify the boarding search process for university students across Sri Lanka
              and create a trusted community where students can make informed decisions about
              their accommodation.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Features
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Advanced search with filters by price, location, and amenities</li>
              <li>Integrated Google Maps for precise locations</li>
              <li>Direct WhatsApp contact with landlords</li>
              <li>Student reviews and ratings</li>
              <li>Verified listings by our admin team</li>
            </ul>

            <div className="bg-gradient-to-r from-primary-50 to-secondary-50 p-6 rounded-xl mt-8">
              <h3 className="text-xl font-bold mb-2">Academic Project</h3>
              <p>
                This platform is developed as part of IT2080 - IT PROJECT course at
                Sri Lanka Institute of Information Technology (SLIIT) for the academic
                year 2025, Year 2 Semester 2.
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-xl font-bold mb-4">Contact Us</h3>
              <p>
                For inquiries, partnerships, or support:<br />
                Email: info@unibordima.lk<br />
                Phone: +94 11 234 5678
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
