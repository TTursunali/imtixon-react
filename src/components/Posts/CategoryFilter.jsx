import React from 'react';

export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="flex items-center justify-center gap-4 mb-12">
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-6 py-2 rounded-lg font-medium transition-colors ${
            selected === cat
              ? 'bg-indigo-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}