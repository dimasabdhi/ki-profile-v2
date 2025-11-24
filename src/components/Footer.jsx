import { HiHeart } from 'react-icons/hi';
import logo from '../assets/KIYOKUNI.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <img src={logo} alt="Kiyokuni" className="h-12 w-auto mb-4" />
            <p className="text-gray-300 mb-4 leading-relaxed">
              A leading manufacturer specializing in precision metal pressing, tooling, and assembly solutions. 
              Proud affiliate of Kiyokuni Industry Co., Ltd. Japan.
            </p>
            <p className="text-sm text-gray-400">
              Established 1995 | ISO Certified
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-300 hover:text-sky-400 transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="text-gray-300 hover:text-sky-400 transition-colors">About Us</a>
              </li>
              <li>
                <a href="#business" className="text-gray-300 hover:text-sky-400 transition-colors">Business Groups</a>
              </li>
              <li>
                <a href="#products" className="text-gray-300 hover:text-sky-400 transition-colors">Products</a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-sky-400 transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>EJIP Industrial Park</li>
              <li>Cikarang, Bekasi 17550</li>
              <li className="pt-2">
                <a href="tel:+622189707021" className="hover:text-sky-400 transition-colors">
                  (021) 8970721
                </a>
              </li>
              <li>
                <a href="mailto:info@kiyokuni.co.id" className="hover:text-sky-400 transition-colors">
                  info@kiyokuni.co.id
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; {currentYear} PT. Kiyokuni Indonesia. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm flex items-center">
              Made with <HiHeart className="text-red-500 mx-1" /> for Excellence
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;