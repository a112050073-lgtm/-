import React from 'react';
import { Star } from 'lucide-react';

const Marquee: React.FC = () => {
  const items = [
    "Now Booking for 2025",
    "Public Relations",
    "Brand Strategy",
    "Content Creation",
    "Social Media",
    "Creative Direction"
  ];

  // Triplicate the list to ensure smooth infinite scroll
  const fullList = [...items, ...items, ...items, ...items];

  return (
    <div className="bg-studio-pink border-b border-studio-black py-4 overflow-hidden whitespace-nowrap relative flex select-none">
      <div className="animate-marquee flex gap-16 text-studio-black font-bold uppercase tracking-[0.3em] text-xs items-center">
        {fullList.map((text, idx) => (
          <React.Fragment key={idx}>
            <span>{text}</span>
            <Star className="w-3 h-3 fill-studio-black text-studio-black" />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default Marquee;