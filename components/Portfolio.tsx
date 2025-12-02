import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface WorkItem {
  category: string;
  title: string;
  description: string;
  image: string;
}

const works: WorkItem[] = [
  {
    category: "Strategy",
    title: "品牌提案企劃",
    description: "從 0 到 1 的完整規劃，協助新創品牌建立市場定位。",
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    category: "Social Media",
    title: "社群企劃文案",
    description: "提升互動率的內容策略，創造單月 200% 成長。",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    category: "Content",
    title: "視覺形象指導",
    description: "為時尚品牌打造的全新視覺語言與攝影風格。",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    category: "PR Event",
    title: "新品發布會",
    description: "統籌超過 50 位 KOL 出席的實體公關活動。",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

const Portfolio: React.FC = () => {
  return (
    <section id="works" className="bg-studio-cream">
      <div className="p-12 md:p-20 text-center border-b border-studio-black relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-studio-black/10 rounded-full pointer-events-none"></div>
        <span className="bg-studio-pink text-white rounded-full px-4 py-1 text-xs uppercase tracking-widest font-bold rotate-[-5deg] inline-block mb-4 shadow-md">View Our</span>
        <h2 className="text-6xl font-display font-bold">Recent <span className="font-script text-7xl relative top-4 text-studio-black">Projects</span></h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {works.map((work, index) => (
          <div 
            key={index}
            className={`
              p-12 hover:bg-white transition duration-500 group cursor-pointer border-b border-studio-black
              ${index % 2 === 0 ? 'md:border-r' : ''}
              ${index >= works.length - (works.length % 2 === 0 ? 2 : 1) ? 'md:border-b-0' : ''}
            `}
          >
            <div className="aspect-[4/3] bg-gray-100 border border-studio-black mb-8 overflow-hidden relative shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] group-hover:shadow-none transition-all duration-300 group-hover:translate-x-1 group-hover:translate-y-1">
              <img 
                src={work.image} 
                alt={work.title}
                className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition duration-700"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-studio-pink mb-2 block">{work.category}</span>
                <h3 className="text-2xl font-display font-bold mb-2">{work.title}</h3>
                <p className="text-sm font-light text-studio-black/60">{work.description}</p>
              </div>
              <ArrowUpRight className="w-8 h-8 text-studio-black opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;