import React, { useState } from 'react';

const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1538370965046-79c0d6907d47?w=400&fit=crop',
  'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&fit=crop',
  'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=400&fit=crop',
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&fit=crop',
  'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&fit=crop',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&fit=crop',
];

export const Gallery: React.FC = () => {
  const [selected, setSelected] = useState<string | null>(null);
  
  return (
    <div className="flex-1 bg-black overflow-y-auto">
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center cursor-pointer p-4"
          onClick={() => setSelected(null)}
        >
          <img src={selected} className="max-w-full max-h-full rounded-xl shadow-2xl object-contain" alt="preview" />
        </div>
      )}
      <div className="grid grid-cols-3 gap-1 p-1">
        {GALLERY_IMAGES.map((img, i) => (
          <img
            key={i}
            src={img}
            alt=""
            onClick={() => setSelected(img)}
            className="w-full aspect-square object-cover cursor-pointer hover:opacity-90 transition-opacity"
          />
        ))}
      </div>
    </div>
  );
};
