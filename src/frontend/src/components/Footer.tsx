import { SiFacebook, SiInstagram, SiX } from 'react-icons/si';
import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'falahar-app';

  return (
    <footer className="bg-gradient-to-b from-background to-fresh-green/5 border-t-2 border-wood-light">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-fresh-green">Falahar</h3>
            <p className="text-muted-foreground leading-relaxed">
              Your trusted destination for healthy, delicious, and nutritious food in Ahmedabad. 
              Fresh ingredients, no preservatives, pure goodness.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-foreground">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#menu" className="text-muted-foreground hover:text-fresh-green transition-colors">
                  Our Menu
                </a>
              </li>
              <li>
                <a href="#about" className="text-muted-foreground hover:text-fresh-green transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#location" className="text-muted-foreground hover:text-fresh-green transition-colors">
                  Location
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-foreground">Follow Us</h4>
            
            <div className="flex gap-4 justify-center md:justify-start pt-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-wood-light hover:bg-fresh-green hover:text-white flex items-center justify-center transition-all"
                aria-label="Facebook"
              >
                <SiFacebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-wood-light hover:bg-fresh-green hover:text-white flex items-center justify-center transition-all"
                aria-label="Instagram"
              >
                <SiInstagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-wood-light hover:bg-fresh-green hover:text-white flex items-center justify-center transition-all"
                aria-label="Twitter"
              >
                <SiX className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-wood-light">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} Falahar. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Built with <Heart className="w-4 h-4 text-fresh-green fill-fresh-green" /> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-fresh-green hover:underline font-medium"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
