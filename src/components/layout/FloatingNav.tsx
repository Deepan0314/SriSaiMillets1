import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ShoppingBag, User, Menu, X } from 'lucide-react';
const links = [
{
  name: 'Home',
  path: '/'
},
{
  name: 'Products',
  path: '/products'
},
{
  name: 'About',
  path: '/about'
},
{
  name: 'Contact',
  path: '/contact'
}];

export function FloatingNav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);
  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 sm:pt-6 transition-all duration-500"
        initial={{
          y: -100
        }}
        animate={{
          y: 0
        }}
        transition={{
          type: 'spring',
          stiffness: 100,
          damping: 20
        }}>
        
        <div
          className={`w-full max-w-6xl flex items-center justify-between transition-all duration-500 ${isScrolled ? 'glass rounded-full py-3 px-6 sm:px-8' : 'bg-transparent py-4 px-4 sm:px-6'}`}>
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white transform group-hover:rotate-12 transition-transform">
              <span className="font-serif italic text-lg leading-none">S</span>
            </div>
            <span className="font-serif font-semibold text-xl tracking-wide text-primary">
              Srisai Millets
            </span>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className="relative font-sans text-sm font-medium text-charcoal hover:text-primary transition-colors py-2 group">
                  
                  {link.name}
                  {isActive &&
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-full"
                    initial={false}
                    transition={{
                      type: 'spring',
                      stiffness: 300,
                      damping: 30
                    }} />

                  }
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary/30 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                </Link>);

            })}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4 sm:gap-6 text-charcoal">
            <button className="hover:text-primary transition-colors hidden sm:block">
              <Search className="w-5 h-5" />
            </button>
            <button className="hover:text-primary transition-colors hidden sm:block">
              <Heart className="w-5 h-5" />
            </button>
            <button className="hover:text-primary transition-colors relative group">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-secondary text-white text-[10px] font-bold flex items-center justify-center rounded-full group-hover:scale-110 transition-transform">
                2
              </span>
            </button>
            <Link
              to="/login"
              className="hover:text-primary transition-colors hidden sm:block">
              
              <User className="w-5 h-5" />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-primary"
              onClick={() => setMobileMenuOpen(true)}>
              
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen &&
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          className="fixed inset-0 z-[60] bg-cream/95 backdrop-blur-xl flex flex-col">
          
            <div className="flex justify-end p-6">
              <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-primary bg-primary/10 rounded-full">
              
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 flex flex-col items-center justify-center gap-8">
              {links.map((link, i) =>
            <motion.div
              key={link.name}
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: i * 0.1
              }}>
              
                  <Link
                to={link.path}
                className={`font-serif text-4xl ${location.pathname === link.path ? 'text-primary italic' : 'text-charcoal'}`}>
                
                    {link.name}
                  </Link>
                </motion.div>
            )}
              <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: links.length * 0.1
              }}
              className="flex gap-6 mt-8 text-primary">
              
                <Search className="w-6 h-6" />
                <Heart className="w-6 h-6" />
                <Link to="/login">
                  <User className="w-6 h-6" />
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        }
      </AnimatePresence>
    </>);

}