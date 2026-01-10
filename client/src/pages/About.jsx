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
            UniBoardima.lk ගැන
          </h1>

          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p className="text-lg">
              UniBordima.lk කියන්නේ කැම්පස් එකට ලඟින් හොඳ, ආරක්ෂිත, අඩු වියදමක බෝඩිං / නවාතැන් හොයාගන්න සිසුන්ට ලේසි කරන්න තමයි මේක හදලා තියෙන්නේ.
            </p>

            <p>
              බෝඩිං එකක් හොයද්දි අපි හැමෝම මුහුණ දෙන ප්‍රශ්න තියෙනවානේ.
              “මේක ඇත්තද?”, “මිල වැඩියිද?”, “කැම්පස් එකට කොච්චර දුරද?” වගේ දේවල්.
            </p>

            <p>
              UniBoardima.lk එකෙන් ඔයාට බෝඩිං ලැයිස්තු බලන්න,
              අනිත් සිසුන් දාලා තියෙන අදහස් කියවන්න,
              නිවාස හිමියන්ට සෘජුව WhatsApp එකෙන් කතා කරන්න පුළුවන්.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              අපේ අරමුණ
            </h2>
            <p>
              ශ්‍රී ලංකාවේ විශ්වවිද්‍යාල සිසුන්ට බෝඩිං හොයන එක stress එකක් නොවෙලා,
              ලේසි සහ විශ්වාසෙන් කරගන්න පුළුවන් දෙයක් කරන්නයි අපේ අරමුණ.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              UniBoardima.lk එකෙන් ඔයාට කරන්න පුළුවන් දේවල්
            </h2>
            <ul className="list-disc list-inside space-y-3">
              <li>මිල, ස්ථානය, පහසුකම් අනුව බෝඩිං හොයන්න</li>
              <li>Google Maps එකෙන් බෝඩිං තියෙන තැන හරියට බලන්න</li>
              <li>නිවාස හිමියන්ට WhatsApp එකෙන් direct කතා කරන්න</li>
              <li>අනිත් සිසුන් දාන reviews සහ ratings බලන්න</li>
              <li>අපේ team එකෙන් check කරපු බෝඩිං ලැයිස්තු බලන්න</li>
            </ul>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-xl font-bold mb-4">Contact Us</h3>
              <p>
                වැඩි විස්තර සඳහා:<br />
                Email: uniboardimalk@gmail.com<br />
                Phone:  +94-714601405
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;