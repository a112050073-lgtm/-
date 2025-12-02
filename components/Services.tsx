import React from 'react';
import { Plus } from 'lucide-react';

interface ServiceItem {
  title: string;
  subtitle: string;
  description: string;
}

const services: ServiceItem[] = [
  {
    title: "Social Media",
    subtitle: "Management",
    description: "社群文案撰寫、溝通主軸設定、Tone & Manner 掌握。專注於提升品牌互動率與粉絲黏著度。"
  },
  {
    title: "Content",
    subtitle: "Creation",
    description: "品牌提案企劃、廣告分鏡腳本繪製。將抽象的品牌理念轉化為具體的視覺與文字內容。"
  },
  {
    title: "Business",
    subtitle: "Strategy Call",
    description: "議題分析與研究、資料視覺化。透過深入的市場調查，為品牌找到最準確的切入點。"
  }
];

const Services: React.FC = () => {
  return (
    <section id="skills" className="bg-studio-cream">
      {services.map((service, index) => (
        <div key={index} className="grid grid-cols-1 md:grid-cols-12 border-b border-studio-black group hover:bg-white transition duration-300">
          
          {/* Title Area */}
          <div className="md:col-span-4 p-10 md:p-14 border-r border-studio-black flex flex-col justify-center">
            <h3 className="text-3xl font-display font-bold leading-none">
              {service.title} <br />
              <span className="font-script text-5xl text-studio-pink relative -top-2">{service.subtitle}</span>—
            </h3>
          </div>

          {/* Description Area */}
          <div className="md:col-span-5 p-10 md:p-14 flex items-center border-r border-studio-black">
            <p className="text-studio-black/70 font-light leading-relaxed">
              {service.description}
            </p>
          </div>

          {/* Action Area */}
          <div className="md:col-span-3 p-10 md:p-14 flex items-center justify-center">
            <button className="px-8 py-3 border border-studio-black rounded-full text-xs uppercase tracking-widest group-hover:bg-studio-pink group-hover:text-white group-hover:border-studio-pink transition cursor-pointer flex items-center gap-2">
              Learn More <Plus className="w-3 h-3" />
            </button>
          </div>
        </div>
      ))}
      
      {/* Social Proof Bar */}
      <div className="bg-studio-pink border-b border-studio-black py-12 px-6">
        <div className="container mx-auto flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-80 mix-blend-multiply">
            {['USA TODAY', 'Forbes', 'BuzzFeed', 'Business Insider'].map((brand) => (
              <span key={brand} className="text-2xl font-display font-bold uppercase tracking-widest">{brand}</span>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Services;