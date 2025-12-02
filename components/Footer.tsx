import React from 'react';
import { Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-studio-black text-white py-20 border-t border-studio-black/20">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="font-script text-5xl text-studio-pink mb-4 block">Studio La Terre</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">Ready to make magic?</h2>
          <a href="mailto:jessica@example.com" className="inline-block bg-white text-studio-black px-10 py-4 rounded-full font-bold hover:bg-studio-pink hover:text-white transition duration-300">
            Get in Touch
          </a>
        </div>
        
        <div className="grid grid-cols-2 gap-8 text-sm uppercase tracking-widest text-white/60">
          <div className="space-y-4">
            <a href="#" className="flex items-center gap-2 hover:text-white transition group">
              <Linkedin className="w-4 h-4" /> <span>LinkedIn</span>
            </a>
            <a href="#" className="flex items-center gap-2 hover:text-white transition group">
              <Instagram className="w-4 h-4" /> <span>Instagram</span>
            </a>
            <a href="#" className="flex items-center gap-2 hover:text-white transition group">
              <Twitter className="w-4 h-4" /> <span>Twitter</span>
            </a>
          </div>
          <div className="text-right md:text-left">
            <p>&copy; {currentYear} Jessica Chiang.</p>
            <p className="mt-2 text-xs opacity-50">Designed with<br />Editorial Style.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;