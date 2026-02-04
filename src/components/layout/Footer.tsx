import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground mt-auto">
      {/* Back to top */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="w-full py-4 bg-secondary/80 hover:bg-secondary/60 transition-colors text-sm font-medium"
      >
        Back to top
      </button>

      {/* Main footer content */}
      <div className="container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Get to Know Us */}
          <div>
            <h3 className="font-bold mb-4">Get to Know Us</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/careers" className="hover:text-primary transition-colors">Careers</Link></li>
              <li><Link to="/press" className="hover:text-primary transition-colors">Press Releases</Link></li>
            </ul>
          </div>

          {/* Connect with Us */}
          <div>
            <h3 className="font-bold mb-4">Connect with Us</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Facebook</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
            </ul>
          </div>

          {/* Make Money with Us */}
          <div>
            <h3 className="font-bold mb-4">Make Money with Us</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/sell" className="hover:text-primary transition-colors">Sell on ShopZone</Link></li>
              <li><Link to="/affiliate" className="hover:text-primary transition-colors">Become an Affiliate</Link></li>
              <li><Link to="/advertise" className="hover:text-primary transition-colors">Advertise Products</Link></li>
            </ul>
          </div>

          {/* Let Us Help You */}
          <div>
            <h3 className="font-bold mb-4">Let Us Help You</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/dashboard" className="hover:text-primary transition-colors">Your Account</Link></li>
              <li><Link to="/orders" className="hover:text-primary transition-colors">Your Orders</Link></li>
              <li><Link to="/help" className="hover:text-primary transition-colors">Help</Link></li>
              <li><Link to="/returns" className="hover:text-primary transition-colors">Returns & Replacements</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-secondary/50">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <Link to="/" className="text-2xl font-bold text-primary">
              Shop<span className="text-secondary-foreground">Zone</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              © 2024 ShopZone. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
