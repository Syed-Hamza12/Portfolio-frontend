import React, { useState } from 'react';
import { PlayCircle, Image as ImageIcon } from 'lucide-react';

export default function MediaViewer({ media }) {
  if (!media || media.length === 0) return null;

  const [activeIndex, setActiveIndex] = useState(0);
  const activeMedia = media[activeIndex];

  return (
    <div className="flex flex-col gap-4">
      {/* Main Viewer */}
      <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden border border-white/10 shadow-2xl">
        {activeMedia.type === 'video' ? (
          <iframe 
            src={activeMedia.url} 
            title="Project Video" 
            className="absolute inset-0 w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          ></iframe>
        ) : (
          <img 
            src={activeMedia.url} 
            alt="Project media" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
      </div>

      {/* Thumbnails */}
      {media.length > 1 && (
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {media.map((item, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`relative h-20 w-32 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                activeIndex === index ? 'border-blue-500 scale-105' : 'border-transparent opacity-50 hover:opacity-100'
              }`}
            >
              {item.type === 'video' ? (
                <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                  <PlayCircle size={24} className="text-white" />
                </div>
              ) : (
                <img src={item.url} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
