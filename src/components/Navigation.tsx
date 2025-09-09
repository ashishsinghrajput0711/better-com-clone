'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 font-bold text-xl text-blue-600">
              Better.com
            </Link>
            <div className="hidden md:ml-6 md:flex md:space-x-8">
              <Link href="/" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                Home
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                About Us
              </Link>
              <Link href="/mortgage-calculator" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                Mortgage Calculator
              </Link>
              <Link href="/start" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                Get Started
              </Link>
            </div>
          </div>
          <div className="hidden md:flex items-center">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium">
              Login
            </button>
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600"
            >
              {/* Hamburger icon */}
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="/" className="text-gray-700 block px-3 py-2 text-base font-medium">
              Home
            </Link>
            <Link href="/about" className="text-gray-700 block px-3 py-2 text-base font-medium">
              About Us
            </Link>
            <Link href="/mortgage-calculator" className="text-gray-700 block px-3 py-2 text-base font-medium">
              Mortgage Calculator
            </Link>
            <Link href="/start" className="text-gray-700 block px-3 py-2 text-base font-medium">
              Get Started
            </Link>
            <div className="pt-4 pb-3 border-t border-gray-200">
              <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-md text-base font-medium">
                Login
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}