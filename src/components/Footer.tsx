import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import logo from '@/assets/new-logo.png';
import PhoneCallModal from './PhoneCallModal';
import { useMobile } from '@/hooks/use-mobile';

const Footer = () => {
  const isMobile = useMobile();
  return (
    <footer className="bg-industrial-blue text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center">
              <img src={logo} alt="Shree Ganesh Engineering" className="h-12 w-auto" />
            </div>
            <p className="text-gray-300 leading-relaxed">
              Leading provider of high-quality scaffolding systems and engineering solutions. 
              Committed to safety, reliability, and excellence in construction support.
            </p>
            <div className="flex items-center space-x-2 text-safety-orange">
              <Clock size={16} />
              <span className="text-sm">Mon-Sat: 9:00 AM - 6:00 PM</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-brand-accent">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-brand-accent transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-brand-accent transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-300 hover:text-brand-accent transition-colors duration-300">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-brand-accent transition-colors duration-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-brand-accent">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-brand-accent mt-1 flex-shrink-0" />
                <p className="text-gray-300 text-sm leading-relaxed">
                  Nandanvan Complex, 21 to 26, Below Vadsar Road, 
                  Nandanvan Society, Suncity, Manjalpur, 
                  Vadodara, Gujarat 390010
                </p>
              </div>
              <div>
      <h3 className="text-lg font-semibold text-brand-accent">Contact Us</h3>
      <p className="mt-2">
        {isMobile ? (
          <PhoneCallModal phoneNumber="+917984758151" displayNumber="+91 7984758151">
            <button 
              className="text-brand-accent font-medium hover:text-brand-accent/80 transition-colors duration-300 underline decoration-brand-accent/30"
              aria-label="Call +91 7984758151"
            >
              📞 +91 7984758151
            </button>
          </PhoneCallModal>
        ) : (
          <a 
            href="tel:+917984758151" 
            className="text-brand-accent font-medium hover:text-brand-accent/80 transition-colors duration-300 underline decoration-brand-accent/30"
            role="button"
            aria-label="Call +91 7984758151"
          >
            📞 +91 7984758151
          </a>
        )}
      </p>
      <p>
        {isMobile ? (
          <PhoneCallModal phoneNumber="+916352168595" displayNumber="+91 6352168595">
            <button 
              className="text-brand-accent font-medium hover:text-brand-accent/80 transition-colors duration-300 underline decoration-brand-accent/30"
              aria-label="Call +91 6352168595"
            >
              📞 +91 6352168595
            </button>
          </PhoneCallModal>
        ) : (
          <a 
            href="tel:+916352168595" 
            className="text-brand-accent font-medium hover:text-brand-accent/80 transition-colors duration-300 underline decoration-brand-accent/30"
            role="button"
            aria-label="Call +91 6352168595"
          >
            📞 +91 6352168595
          </a>
        )}
      </p>
    </div>

              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-brand-accent" />
                <a 
                  href="mailto:info@shreeganeshengineering.com" 
                  className="text-gray-300 hover:text-brand-accent transition-colors duration-300 text-sm"
                >
                  info@shreeganeshengineering.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2024 Shree Ganesh Engineering. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm">
              Engineered with precision • Built for safety
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;