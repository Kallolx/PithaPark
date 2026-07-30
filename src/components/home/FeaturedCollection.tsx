import React from 'react';
import featuredImg from '../../assets/box-bg.png'; 

export const FeaturedCollection: React.FC = () => {
  return (
    <div className="w-full aspect-video rounded-3xl overflow-hidden shadow-xl my-8">
      <img
        src={featuredImg}
        alt="ফেস্টিভ কম্বো"
        className="w-full h-full object-cover"
      />
    </div>
  );
};