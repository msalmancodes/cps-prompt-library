import React from 'react';
import { X } from 'lucide-react';

const FilterChip = ({ label, onRemove }) => (
  <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-50 text-neu-red text-sm rounded-full font-medium">
    {label}
    <button onClick={onRemove} className="hover:text-red-800">
      <X className="w-3 h-3" />
    </button>
  </span>
);

export default FilterChip;

