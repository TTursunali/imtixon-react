import React from 'react';

export default function Loading({ message = 'Yuklanmoqda...' }) {
  return (
    <div className="min-h-screen flex items-center justify-center  from-purple-50 to-blue-50">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-600 text-lg font-medium">{message}</p>
      </div>
    </div>
  );
}