import React from 'react';
import { ArrowRight } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="grid grid-cols-1 md:grid-cols-12 border-b border-studio-black min-h-[60vh]">
      {/* Left Content */}
      <div className="md:col-span-7 border-r border-studio-black p-12 md:p-24 bg-studio-cream relative overflow-hidden flex flex-col justify-center">
        {/* Aura Effect */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-gradient-to-r from-pink-300 to-purple-300 rounded-full blur-[80px] opacity-60 animate-pulse pointer-events-none"></div>
        
        <div className="relative z-10">
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-8 leading-tight">
            Helping Your Brand <br />
            Get Closer to <br />
            Your <span className="font-script text-7xl text-studio-pink relative top-2">Goals</span>—
          </h2>
          <p className="text-xl font-light leading-relaxed max-w-lg mb-8 text-studio-black/80">
            我對廣告策略、品牌溝通與社群內容特別有興趣。喜歡研究不同品牌如何與大眾互動，並透過影像與文字建立獨特風格。
          </p>
          <a href="#contact" className="text-sm font-bold uppercase tracking-widest border-b border-studio-black pb-1 hover:text-studio-pink hover:border-studio-pink transition inline-flex items-center gap-2 group">
            See How I Can Help 
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition"/>
          </a>
        </div>
      </div>
      
      {/* Right Image */}
      <div className="md:col-span-5 relative overflow-hidden group min-h-[400px]">
        <img 
          src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
          alt="Jessica Working Strategy" 
          className="absolute inset-0 w-full h-full object-cover grayscale transition duration-700 group-hover:grayscale-0"
        />
      </div>
    </section>
  );
};

export default About;