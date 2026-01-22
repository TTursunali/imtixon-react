import React from 'react';

export default function Features() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Blogify?</h2>
          <p className="text-xl text-gray-600">Built with modern technologies and best practices to provide the best blogging experience.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-8">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded"></div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Fast</h3>
            <p className="text-gray-600">Lightning-fast performance with modern web technologies for the best reading experience.</p>
          </div>
          <div className="text-center p-8">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-8 h-8 bg-purple-600 rounded-full"></div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Secure</h3>
            <p className="text-gray-600">Your data is protected with industry-standard security practices and encryption.</p>
          </div>
          <div className="text-center p-8">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg"></div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Easy to Manage</h3>
            <p className="text-gray-600">Intuitive admin dashboard makes content management effortless and enjoyable.</p>
          </div>
        </div>
      </div>
    </section>
  );
}