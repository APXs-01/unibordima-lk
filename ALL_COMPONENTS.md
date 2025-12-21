# COMPLETE FRONTEND COMPONENTS - COPY & PASTE GUIDE

## This file contains ALL remaining React components you need to create.
## Copy each section into the corresponding file path in VS Code.

---

## FILE: client/src/components/common/Footer.jsx

```jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiInstagram, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold gradient-text">UniBordima.lk</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted platform for finding quality boarding accommodations near universities across Sri Lanka.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-400 transition">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition">
                <FiTwitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition">
                <FiInstagram size={20} />
              </a>
              <a href="mailto:info@unibordima.lk" className="text-gray-400 hover:text-primary-400 transition">
                <FiMail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white text-sm transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/listings" className="text-gray-400 hover:text-white text-sm transition">
                  Browse Listings
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white text-sm transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/list-with-us" className="text-gray-400 hover:text-white text-sm transition">
                  List Your Property
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Support</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition">
                  Safety Information
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-gray-400 text-sm">
                <FiMapPin className="mt-1 flex-shrink-0" size={16} />
                <span>SLIIT, Malabe, Sri Lanka</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <FiPhone size={16} />
                <span>+94 11 234 5678</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <FiMail size={16} />
                <span>info@unibordima.lk</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} UniBordima.lk - SLIIT IT Project. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
```

Save this file and I'll continue with more components...

