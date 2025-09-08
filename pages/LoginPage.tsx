import React, { useState } from 'react';
import { User } from '../types';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [shagunPassword, setShagunPassword] = useState('');
  const [pagluPassword, setPagluPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (user: User, pass: string) => {
    if (pass === 'meow') {
      setError('');
      onLogin(user);
    } else {
      setError('Incorrect password. Hint: purrrrrrr');
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('https://storage.googleapis.com/aai-web-samples/previews/shagun.png')" }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative container mx-auto p-4 flex flex-col md:flex-row items-center justify-center gap-8">
        {/* Shagun Login */}
        <div className="w-full max-w-sm p-8 space-y-6 bg-gray-800 bg-opacity-70 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-700">
          <h2 className="text-3xl font-bold text-center text-white">Shagun</h2>
          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              handleLogin('Shagun', shagunPassword);
            }}
          >
            <div>
              <label
                htmlFor="shagun-password"
                className="text-sm font-medium text-gray-300 sr-only"
              >
                Password
              </label>
              <input
                id="shagun-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={shagunPassword}
                onChange={(e) => setShagunPassword(e.target.value)}
                className="w-full px-4 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
                placeholder="Password"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 px-4 text-sm font-semibold rounded-lg text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-pink-500 transition-transform transform hover:scale-105"
            >
              Login
            </button>
          </form>
        </div>

        {/* ShagunPaglu Login */}
        <div className="w-full max-w-sm p-8 space-y-6 bg-gray-800 bg-opacity-70 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-700">
          <h2 className="text-3xl font-bold text-center text-white">ShagunPaglu</h2>
          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              handleLogin('ShagunPaglu', pagluPassword);
            }}
          >
            <div>
              <label
                htmlFor="paglu-password"
                className="text-sm font-medium text-gray-300 sr-only"
              >
                Password
              </label>
              <input
                id="paglu-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={pagluPassword}
                onChange={(e) => setPagluPassword(e.target.value)}
                className="w-full px-4 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Password"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 px-4 text-sm font-semibold rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500 transition-transform transform hover:scale-105"
            >
              Login
            </button>
          </form>
        </div>
      </div>
       {error && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 px-6 py-3 bg-red-600/80 backdrop-blur-sm text-white rounded-lg shadow-lg">
            <p>{error}</p>
        </div>
        )}
    </div>
  );
};

export default LoginPage;