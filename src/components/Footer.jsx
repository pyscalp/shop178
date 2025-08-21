import React from 'react';
import { Link } from 'react-router-dom';
import { navLinks, socialLinks } from '../utils/constants';
import * as LucideIcons from 'lucide-react';

/**
 * Footer component with navigation links and social media icons.
 */
const Footer = () => {
  const getLucideIcon = (iconName) => {
    const IconComponent = LucideIcons[iconName];
    return IconComponent ? <IconComponent size={20} /> : null;
  };

  return (
    <footer className="bg-dark text-white py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About Us */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-primary">Toko Andi</h3>
          <p className="text-gray-300 text-sm">
            Toko Andi adalah destinasi belanja online terpercaya untuk segala kebutuhan Anda. Kami berkomitmen menyediakan produk berkualitas dengan pelayanan terbaik.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-primary">Tautan Cepat</h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link to={link.path} className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-primary">Kontak Kami</h3>
          <p className="text-gray-300 text-sm mb-2">
            <LucideIcons.MapPin size={16} className="inline-block mr-2" />
            Jl. Contoh No. 123, Kota Contoh, Indonesia
          </p>
          <p className="text-gray-300 text-sm mb-2">
            <LucideIcons.Phone size={16} className="inline-block mr-2" />
            (021) 1234 5678
          </p>
          <p className="text-gray-300 text-sm mb-4">
            <LucideIcons.Mail size={16} className="inline-block mr-2" />
            info@tokoandi.com
          </p>

          <div className="flex space-x-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-primary transition-colors duration-200"
                aria-label={link.name}
              >
                {getLucideIcon(link.icon)}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Toko Andi. Semua Hak Dilindungi.
      </div>
    </footer>
  );
};

export default Footer;