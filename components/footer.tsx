
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Mail, MapPin, Clock, MessageSquare } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center space-x-3 mb-6"
            >
              <div className="w-12 h-12 rounded-lg overflow-hidden bg-white/10 p-1">
                <Image
                  src="/images/LogoSquareTransparent.png"
                  alt="Rydelight logo"
                  width={48}
                  height={48}
                  sizes="48px"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold">RYDELIGHT</h3>
                <p className="text-gray-400">Premium Chauffeur Service</p>
              </div>
            </motion.div>
            <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
              Private electric chauffeur service across the DFW metro area. Thoughtful private transportation for airport rides, business travel, events, and special occasions.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#0091ea]" />
                <a 
                  href="mailto:booking@rydelight.com"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  booking@rydelight.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MessageSquare className="w-5 h-5 text-[#0091ea]" />
                <a
                  href="sms:+18447933544"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Text 844-Rydelight (844-793-3544)
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-[#0091ea]" />
                <span className="text-gray-300">DFW Metro Area (75-mile radius)</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-[#0091ea]" />
                <span className="text-gray-300">Availability confirmed at booking</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
                {[
                  { name: 'About Us', href: '/#about' },
                  { name: 'Our Services', href: '/#services' },
                  { name: 'Vehicle Features', href: '/#vehicle' },
                  { name: 'Service Area', href: '/#service-area' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-gray-300 transition-colors hover:text-white">
                      {link.name}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Popular Services</h4>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center space-x-2">
                <span className="text-yellow-400" aria-hidden="true">★</span>
                <Link href="/#services" className="transition-colors hover:text-white">Sip & Ride Premium</Link>
              </li>
              <li><Link href="/dfw-airport-transportation/" className="transition-colors hover:text-white">Airport Transfers</Link></li>
              <li><Link href="/#services" className="transition-colors hover:text-white">Business Travel</Link></li>
              <li><Link href="/#services" className="transition-colors hover:text-white">Special Occasions</Link></li>
              <li><Link href="/concert-event-transportation/" className="transition-colors hover:text-white">Corporate Events</Link></li>
            </ul>
            <div className="mt-6">
              <a
                href="https://customer.moovs.app/rydelight/new/info"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm px-6 py-2"
              >
                Book Now
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} Rydelight. All rights reserved.
            </div>
            <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
              <Link href="/privacy/" className="text-gray-400 transition-colors hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms/" className="text-gray-400 transition-colors hover:text-white">
                Terms &amp; Conditions
              </Link>
              <Link href="/cancellation/" className="text-gray-400 transition-colors hover:text-white">
                Cancellation Policy
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
