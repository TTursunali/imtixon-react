import React from 'react';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="min-h-screen flex items-center justify-center  from-purple-50 to-blue-50">
      <div className="text-center max-w-md">
        <div className="text-red-500 text-6xl mb-4">⚠️</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Xatolik yuz berdi</h2>
        <p className="text-gray-600 mb-6">{message}</p>
        {onRetry && (
          <button 
            onClick={onRetry}
            className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-medium shadow-lg hover:shadow-xl"
          >
            Qayta urinish
          </button>
        )}
      </div>
    </div>
  );
}