import React from 'react';

export default function LoginIllustration() {
  return (
    <div className=" from-indigo-500 via-purple-500 to-pink-400 p-8 md:p-12 flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-400 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-400 rounded-full opacity-20 blur-3xl"></div>
      
      <div className="relative z-10 bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-8 mb-8 max-w-md">
        <div className="flex flex-col items-center">
          <div className="relative mb-6">
            <div className="w-32 h-32  from-purple-600 to-purple-700 rounded-3xl flex items-center justify-center relative shadow-2xl">
              <div className="absolute bottom-8 w-16 h-20 bg-purple-800 rounded-lg"></div>
              <div className="absolute top-4 w-12 h-16 border-8 border-purple-800 rounded-t-full"></div>
              <div className="absolute bottom-14 w-3 h-3 bg-purple-400 rounded-full"></div>
              <div className="absolute bottom-10 w-1 h-6 bg-purple-400"></div>
            </div>
            
            <div className="absolute -right-4 top-4 w-10 h-10 bg-purple-400 rounded-full flex items-center justify-center shadow-lg animate-bounce">
              <div className="w-5 h-1.5 bg-white rounded"></div>
            </div>
            
            <div className="absolute -left-6 top-8 w-10 h-10 bg-purple-300 rounded-lg flex items-center justify-center shadow-lg animate-pulse">
              <div className="w-6 h-6 bg-white bg-opacity-30 rounded"></div>
            </div>
          </div>

          <div className="w-full bg-white bg-opacity-20 rounded-lg px-4 py-3 mb-2 backdrop-blur-sm">
            <div className="h-2 w-3/4 bg-white bg-opacity-50 rounded"></div>
          </div>
          
          <p className="text-white text-xs text-center opacity-80 mt-2">
            A methodology to analyze user's organization
          </p>
        </div>
      </div>

      <div className="relative z-10 text-center">
        <h2 className="text-3xl font-bold text-white mb-3">Start Your Journey</h2>
        <p className="text-white text-opacity-90 text-lg">
          Join thousands of creators sharing their stories on Blogify
        </p>
      </div>
    </div>
  );
}