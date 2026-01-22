import React from 'react';
import { ArrowRight, Edit3 } from 'lucide-react';

export default function Hero({ onNavigate }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Create, Read, <span className="text-indigo-600">Inspire.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Discover stories written by amazing people. Share your knowledge and inspire others with your unique perspective.
          </p>
          <div className="flex gap-4">
            <button 
              onClick={() => onNavigate('posts')} 
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
            >
              Explore Posts <ArrowRight className="w-5 h-5" />
            </button>
            <button className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:border-gray-400 transition-colors">
              Get Started
            </button>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Edit3 className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <div className="h-3 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-2 bg-gray-100 rounded w-1/2"></div>
              </div>
            </div>
            <div className=" from-indigo-500 to-purple-600 rounded-lg p-6 text-white">
              <h3 className="font-bold mb-2">Learn/Refine Conexion</h3>
              <p className="text-sm opacity-90 mb-4">Discover amazing content from talented writers</p>
              <button className="bg-white text-indigo-600 px-4 py-2 rounded text-sm font-medium">
                Explore Now
              </button>
            </div>
            <div className="flex justify-between items-center">
              <div className="w-16 h-16 bg-purple-200 rounded-full"></div>
              <div className="w-16 h-16 bg-blue-200 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}