// export default function Footer() {
//   return (
//     <footer className="bg-gray-800 text-white mt-auto">
//       <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           <div>
//             <h3 className="text-lg font-semibold mb-4">Better.com</h3>
//             <p className="text-gray-300">
//               Making homeownership simpler, faster, and more accessible for all Americans.
//             </p>
//           </div>
//           <div>
//             <h3 className="text-lg font-semibold mb-4">Navigation</h3>
//             <ul className="space-y-2">
//               <li><a href="/" className="text-gray-300 hover:text-white">Home</a></li>
//               <li><a href="/about" className="text-gray-300 hover:text-white">About Us</a></li>
//               <li><a href="/mortgage-calculator" className="text-gray-300 hover:text-white">Mortgage Calculator</a></li>
//               <li><a href="/start" className="text-gray-300 hover:text-white">Get Started</a></li>
//             </ul>
//           </div>
//           <div>
//             <h3 className="text-lg font-semibold mb-4">Contact</h3>
//             <p className="text-gray-300">1 World Trade Center, New York City, US</p>
//             <p className="text-gray-300">support@better.com</p>
//           </div>
//         </div>
//         <div className="mt-8 pt-8 border-t border-gray-700 text-center">
//           <p className="text-gray-300">© {new Date().getFullYear()} Better.com. All rights reserved.</p>
//         </div>
//       </div>
//     </footer>
//   );
// }


import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Better.com</h3>
            <p className="text-gray-300">
              Making homeownership simpler, faster, and more accessible for all
              Americans.
            </p>
          </div>

          {/* Navigation Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="text-gray-300 hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/mortgage-calculator"
                  className="text-gray-300 hover:text-white"
                >
                  Mortgage Calculator
                </Link>
              </li>
              <li>
                <Link href="/start" className="text-gray-300 hover:text-white">
                  Get Started
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <p className="text-gray-300">
              1 World Trade Center, New York City, US
            </p>
            <p className="text-gray-300">support@better.com</p>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-700 text-center">
          <p className="text-gray-300">
            © {new Date().getFullYear()} Better.com. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
