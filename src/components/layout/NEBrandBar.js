import React from 'react';

const NEBrandBar = () => (
  <div className="bg-black">
    <div className="max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {/* Northeastern "N" logo block */}
        <div className="w-8 h-8 bg-neu-red flex items-center justify-center flex-shrink-0">
          <span className="text-white font-black text-lg leading-none" style={{ fontFamily: 'Georgia, serif' }}>N</span>
        </div>
        <div className="leading-tight">
          <div className="text-white text-sm font-bold tracking-wide">Northeastern University</div>
          <div className="text-gray-400 text-xs tracking-wide">College of Professional Studies</div>
        </div>
      </div>
    </div>
  </div>
);

export default NEBrandBar;

