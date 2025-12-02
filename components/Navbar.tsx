import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#skills' },
    { name: 'Portfolio', href: '#works' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 border-b border-studio-black ${scrolled ? 'bg-studio-cream/95 backdrop-blur-md' : 'bg-studio-cream'}`}>
      <div className="flex justify-between items-stretch h-20">
        {/* Logo */}
        <a href="#" className="flex items-center px-8 border-r border-studio-black hover:bg-studio-pink hover:text-white transition duration-500 group">
          <span className="text-3xl font-display italic tracking-widest group-hover:scale-110 transition">JC.</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex flex-1 justify-end items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="h-full flex items-center px-8 border-l border-studio-black hover:bg-studio-black hover:text-white transition font-medium tracking-widest text-sm uppercase"
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="h-full flex items-center px-10 border-l border-studio-black bg-studio-pink text-white hover:bg-studio-black transition font-bold tracking-widest text-sm uppercase">
            Let's Talk
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden px-8 border-l border-studio-black hover:bg-studio-pink hover:text-white transition"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden bg-studio-cream border-b border-studio-black absolute w-full">
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="py-4 px-8 border-b border-studio-black/10 hover:bg-studio-pink hover:text-white transition uppercase tracking-widest text-sm font-medium"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact"
              onClick={() => setIsOpen(false)} 
              className="py-6 px-8 bg-studio-black text-white text-center uppercase tracking-widest text-sm font-bold"
            >
              Get In Touch
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;