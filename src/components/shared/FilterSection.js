import React from 'react';

const FilterSection = ({ title, options, selected, onToggle }) => (
  <div className="mb-6 last:mb-0">
    <h3 className="font-medium text-gray-900 text-sm mb-3">{title}</h3>
    <div className="space-y-2">
      {options.map(option => (
        <label key={option} className="flex items-center gap-2.5 cursor-pointer group">
          <input
            type="checkbox"
            checked={selected.includes(option)}
            onChange={() => onToggle(option)}
            className="rounded border-gray-300 text-neu-red focus:ring-neu-red"
          />
          <span className="text-sm text-gray-700 group-hover:text-gray-900">{option}</span>
        </label>
      ))}
    </div>
  </div>
);

export default FilterSection;

