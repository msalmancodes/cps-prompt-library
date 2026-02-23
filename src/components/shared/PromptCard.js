import React from 'react';
import { Video, Eye } from 'lucide-react';

const PromptCard = ({ prompt, onClick, compact = false }) => (
  <div
    onClick={onClick}
    className="bg-white rounded-lg border border-gray-200 p-6 hover:border-neu-red hover:shadow-md transition-all cursor-pointer group"
  >
    <div className="flex items-start justify-between mb-3">
      <h3 className={`font-medium text-gray-900 group-hover:text-neu-red transition-colors ${compact ? 'text-sm' : 'text-lg'}`}>
        {prompt.title}
      </h3>
      {prompt.hasVideo && (
        <Video className="w-4 h-4 text-gray-400 flex-shrink-0 ml-2" />
      )}
    </div>

    <p className={`text-gray-600 mb-4 ${compact ? 'text-xs line-clamp-2' : 'text-sm line-clamp-3'}`}>
      {prompt.description}
    </p>

    <div className="flex flex-wrap gap-1.5 mb-4">
      {prompt.programs.slice(0, 2).map(prog => (
        <span key={prog} className="px-2 py-0.5 bg-red-50 text-neu-red rounded text-xs font-medium">
          {prog}
        </span>
      ))}
      {prompt.programs.length > 2 && (
        <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded text-xs">
          +{prompt.programs.length - 2}
        </span>
      )}
    </div>

    {!compact && (
      <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100">
        <span>{prompt.author_name}</span>
        <span className="flex items-center gap-1">
          <Eye className="w-3 h-3" />
          {prompt.views}
        </span>
      </div>
    )}
  </div>
);

export default PromptCard;

