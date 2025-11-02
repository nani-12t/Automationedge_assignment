// src/components/Hero.jsx
import { useState } from 'react';

export default function Hero() {
  const [isHovered, setIsHovered] = useState(false);

  const handleStartBuilding = () => {
    // Handle start building action
    console.log('Start building clicked');
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          Build AI agents by chatting
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Lovable is the easiest way to create AI agents. Just describe what you want in plain English, and we'll handle the rest.
        </p>
        <button
          onClick={handleStartBuilding}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`px-8 py-4 text-lg font-medium text-white rounded-full transition-all duration-300 ${
            isHovered ? 'bg-blue-700 shadow-lg' : 'bg-blue-600 shadow-md'
          }`}
        >
          Start Building
          <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>
      </div>
    </div>
  );
}
