import React from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiInstagram, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold">UniBoardima.lk</h3>
            <p className="text-gray-400 text-sm">
              Your trusted platform for finding quality boarding accommodations near universities.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-400"><FiFacebook /></a>
              <a href="#" className="text-gray-400 hover:text-primary-400"><FiTwitter /></a>
              <a href="#" className="text-gray-400 hover:text-primary-400"><FiInstagram /></a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white text-sm">Home</Link></li>
              <li><Link to="/listings" className="text-gray-400 hover:text-white text-sm">Listings</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white text-sm">About</Link></li>
              <li><Link to="/list-with-us" className="text-gray-400 hover:text-white text-sm">List With Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white text-sm">Help Center</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm">FAQs</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <FiMapPin size={16} />
                <span>SLIIT, Malabe</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <FiPhone size={16} />
                <span>+94-714601405</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <FiMail size={16} />
                <span>uniboardimalk@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 UniBordima.lk - SLIIT IT Project. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
