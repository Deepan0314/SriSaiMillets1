import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Youtube, ArrowRight } from 'lucide-react';
export function Footer() {
  return (
    <footer className="bg-darkGreen text-lightCream pt-20 pb-8 rounded-t-[3rem] mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand Col */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white">
                <span className="font-serif italic text-xl leading-none">
                  S
                </span>
              </div>
              <span className="font-serif font-semibold text-2xl tracking-wide text-white">
                Srisai Millets
              </span>
            </Link>
            <p className="text-lightCream/80 font-sans text-sm leading-relaxed max-w-xs">
              Pure organic millet products crafted for healthier living. Rooted
              in tradition, grown for tomorrow.
            </p>
            <div className="flex items-center gap-4">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) =>
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                
                  <Icon className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Shop Col */}
          <div>
            <h4 className="font-accent font-semibold text-white tracking-wider uppercase text-sm mb-6">
              Shop
            </h4>
            <ul className="space-y-4">
              {[
              'Millet Noodles',
              'Millet Papad',
              'Pickles',
              'Traditional Snacks',
              'Millet Flour',
              'Whole Millets'].
              map((item) =>
              <li key={item}>
                  <Link
                  to="/products"
                  className="text-lightCream/80 hover:text-secondary transition-colors text-sm flex items-center gap-2 group">
                  
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {item}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Company Col */}
          <div>
            <h4 className="font-accent font-semibold text-white tracking-wider uppercase text-sm mb-6">
              Company
            </h4>
            <ul className="space-y-4">
              {[
              'About Us',
              'Contact',
              'Our Farmers',
              'Sustainability',
              'Blog'].
              map((item) =>
              <li key={item}>
                  <Link
                  to={
                  item === 'About Us' ?
                  '/about' :
                  item === 'Contact' ?
                  '/contact' :
                  '#'
                  }
                  className="text-lightCream/80 hover:text-secondary transition-colors text-sm flex items-center gap-2 group">
                  
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {item}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Support Col */}
          <div>
            <h4 className="font-accent font-semibold text-white tracking-wider uppercase text-sm mb-6">
              Support
            </h4>
            <ul className="space-y-4">
              {[
              'Shipping Policy',
              'Returns & Refunds',
              'FAQ',
              'Track Order',
              'Privacy Policy'].
              map((item) =>
              <li key={item}>
                  <a
                  href="#"
                  className="text-lightCream/80 hover:text-secondary transition-colors text-sm flex items-center gap-2 group">
                  
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {item}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-lightCream/60 text-sm">
            © {new Date().getFullYear()} Srisai Millets. All rights reserved.
          </p>
          <p className="text-lightCream/80 text-sm font-serif italic">
            Crafted with care in India 🌾
          </p>
        </div>
      </div>
    </footer>);

}