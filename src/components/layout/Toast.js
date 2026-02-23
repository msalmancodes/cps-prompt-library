import React from 'react';
import { Check } from 'lucide-react';

const Toast = ({ message }) => (
  <div className="fixed bottom-6 right-6 bg-gray-900 text-white px-5 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50">
    <Check className="w-4 h-4 text-green-400" />
    <span className="text-sm">{message}</span>
  </div>
);

export default Toast;

