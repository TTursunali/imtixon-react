import React from 'react';
import { ArrowLeft } from 'lucide-react';
import Logo from '../Layout/Logo';

export default function LoginForm({ email, password, onEmailChange, onPasswordChange, onLogin, onBack }) {
  return (
    <div className="p-8 md:p-12 flex flex-col">
      <Logo onClick={onBack} />

      <button 
        onClick={onBack} 
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-12 w-fit transition-colors mt-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm">Back to Home</span>
      </button>

      <div className="flex-1">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
        <p className="text-gray-600 mb-8">Enter your credentials to access your account</p>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={onEmailChange}
              placeholder="name@example.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={onPasswordChange}
              placeholder="••••••••"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all"
            />
          </div>

          <button
            onClick={onLogin}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl"
          >
            Login
          </button>

          <p className="text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <button className="text-indigo-600 hover:text-indigo-700 font-medium">Sign up</button>
          </p>
        </div>
      </div>
    </div>
  );
}