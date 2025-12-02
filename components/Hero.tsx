import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <header className="pt-20 min-h-screen grid grid-cols-1 md:grid-cols-2 border-b border-studio-black">
      {/* Left: Image (Mobile Order 2) */}
      <div className="relative order-2 md:order-1 border-r border-studio-black min-h-[50vh] md:min-h-auto overflow-hidden group">
        <img 
          src="https://images.unsplash.com/photo-1493612276216-ee3925520721?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
          alt="Jessica Chiang Portrait" 
          className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-1000 ease-in-out scale-105 group-hover:scale-100"
        />
      </div>

      {/* Right: Content (Mobile Order 1) */}
      <div className="order-1 md:order-2 flex flex-col justify-center p-12 md:p-20 relative bg-studio-cream overflow-hidden">
        {/* Decorative Blob/Sticker */}
        <div className="absolute top-10 right-10 md:left-10 md:top-24 animate-blob z-20">
          <div className="bg-studio-pink text-white w-28 h-16 rounded-[50%] flex items-center justify-center transform -rotate-12 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border border-studio-black">
            <span className="font-script text-3xl transform rotate-0">Hey You!</span>
          </div>
        </div>

        <div className="mt-12 md:mt-0 relative z-10">
          <h1 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] mb-8">
            It's Time to <br />
            <span className="font-script text-8xl md:text-9xl text-studio-pink ml-4 block md:inline relative -top-4">Stop</span> <br />
            Playing Small.
          </h1>
          
          <div className="text-lg text-studio-black/70 mb-12 leading-loose max-w-md font-light border-l-2 border-studio-pink pl-6">
            <p>我是江庭葦。<br />
            一位善於將模糊想法轉化為<br />精準策略的公關人。</p>
          </div>

          <a 
            href="#works" 
            className="group inline-flex items-center gap-4 bg-studio-pink text-studio-black border border-studio-black px-12 py-4 rounded-full text-sm uppercase tracking-widest font-bold hover:bg-studio-black hover:text-white transition-all duration-300 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
          >
            View Works
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Hero;