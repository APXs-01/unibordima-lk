import React from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiMail, FiPhone } from 'react-icons/fi';

const ListWithUs = () => {
  const steps = [
    {
      title: 'Contact Our Team',
      description: 'Reach out via WhatsApp, email, or phone with your property details'
    },
    {
      title: 'Share Property Details',
      description: 'Provide photos, location (coordinates), rent amount, amenities, and rules'
    },
    {
      title: 'Verification',
      description: 'Our team will verify the information and may request additional details'
    },
    {
      title: 'Go Live',
      description: 'Your listing will be published and visible to thousands of students'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            List Your Property
          </h1>
          <p className="text-gray-600 text-lg">
            Reach thousands of university students looking for boarding places
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-6 mb-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-md flex items-start space-x-4"
            >
              <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                {index + 1}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8 mb-12"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">Why List With Us?</h2>
          <ul className="space-y-3">
            {[
              'Free listing service',
              'Reach thousands of students',
              'Verified student reviews',
              'Direct contact via WhatsApp',
              'Location shown on Google Maps',
              'Professional listing management'
            ].map((benefit, index) => (
              <li key={index} className="flex items-center space-x-3">
                <FiCheck className="text-green-500 flex-shrink-0" size={20} />
                <span className="text-gray-700">{benefit}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl shadow-xl p-8 text-center"
        >
          <h2 className="text-2xl font-bold mb-6">Ready to List?</h2>
          <p className="text-gray-600 mb-8">
            Contact our admin team to get started
          </p>

          <div className="space-y-4">
            <a
              href="https://wa.me/94112345678"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center space-x-2"
            >
              <span>Contact via WhatsApp</span>
            </a>

            <div className="pt-6 border-t border-gray-200 space-y-2">
              <div className="flex items-center justify-center space-x-2 text-gray-600">
                <FiMail />
                <span>admin@unibordima.lk</span>
              </div>
              <div className="flex items-center justify-center space-x-2 text-gray-600">
                <FiPhone />
                <span>+94 11 234 5678</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ListWithUs;
