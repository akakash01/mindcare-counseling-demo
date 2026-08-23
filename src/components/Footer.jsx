'use client';
import Link from 'next/link';
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
} from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white px-2 py-10 sm:py-12">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Info */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              {/* <img
                src=""
                alt=""
                className="h-10 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              /> */}
              <span className=" text-2xl font-bold hover:text-blue-600">Demo</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mt-2">
              Empowering meaningful connections through authentic conversations.
            </p>
            <div className="flex gap-4 mt-4">
              {/* <a href="#"
                aria-label="Facebook"
                target='_blank'
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white">
                <FaFacebook size={20} />
              </a> */}
              <a href="#"
                aria-label="Instagram"
                target='_blank'
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white">
                <FaInstagram size={20} />
              </a>
              <a href="#"
                target='_blank'
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-gray-400 hover:text-white"
              >
                <FaLinkedin size={20} />
              </a>
              {/* <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="text-gray-400 hover:text-white"
              >
                <FaYoutube size={20} />
              </a> */}
            </div>

            <div className="mt-4 text-sm space-y-1">
              <Link
                href="mailto:demo@gmail.com"
                className="text-blue-400 hover:underline block"
              >
                📧 demo@gmail.com
              </Link>
            </div>
            <p className='font-quickd'></p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/" className="hover:text-blue-400">Home</Link></li>
              <li><Link href="/about" className="hover:text-blue-400">About Us</Link></li>
              <li><Link href="/blog" className="hover:text-blue-400">Blog</Link></li>
              <li><Link href="/contact-us" className="hover:text-blue-400">Contact</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/terms" className="hover:text-blue-400">Terms of Service</Link></li>
              <li><Link href="/legal-policy" className="hover:text-blue-400">Privacy Policy</Link></li>
              <li><Link href="/cookies" className="hover:text-blue-400">Cookie Policy</Link></li>
            </ul>
          </div>

          {/* Optional – Location or App Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Get in Touch</h3>
            <p className="text-sm text-gray-400 mb-2">We’re always here to listen to you.</p>
            <Link
              href="/contact-us"
              className="inline-block text-sm text-blue-400 hover:underline"
            >
              Contact Support
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-2 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Demo. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
