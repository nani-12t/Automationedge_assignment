import { useState } from 'react';
import { StarIcon, ArrowUpRightIcon, UserCircleIcon } from '@heroicons/react/24/solid';

const communityProjects = [
  { 
    id: 1, 
    title: 'AI Art Generator', 
    category: 'Featured', 
    description: 'Create stunning AI-generated artwork with custom prompts and styles',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    remixes: 156,
    creator: 'AI_Enthusiast',
    likes: 289,
    views: '1.2k',
    isFeatured: true
  },
  { 
    id: 2, 
    title: '3D Portfolio Template', 
    category: 'Discover', 
    description: 'A modern 3D portfolio template built with Three.js and React',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    remixes: 87,
    creator: 'DevDesigner',
    likes: 143,
    views: '845',
    isFeatured: true
  },
  { 
    id: 3, 
    title: 'E-commerce Dashboard', 
    category: 'Website', 
    description: 'Complete admin dashboard for e-commerce analytics and management',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    remixes: 64,
    creator: 'WebMaster',
    likes: 98,
    views: '523',
    isFeatured: false
  },
  { 
    id: 4, 
    title: 'Fitness Tracker', 
    category: 'Mobile', 
    description: 'Track your workouts and nutrition with this beautiful fitness app',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    remixes: 42,
    creator: 'FitCoder',
    likes: 76,
    views: '412',
    isFeatured: false
  },
  { 
    id: 5, 
    title: 'Music Visualizer', 
    category: 'Art', 
    description: 'Create beautiful audio-reactive visuals with WebGL and Tone.js',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    remixes: 93,
    creator: 'AudioViz',
    likes: 201,
    views: '1.1k',
    isFeatured: true
  },
  { 
    id: 6, 
    title: 'Recipe Finder', 
    category: 'Food', 
    description: 'Find and save your favorite recipes with nutritional information',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80',
    remixes: 57,
    creator: 'ChefCode',
    likes: 89,
    views: '378',
    isFeatured: false
  },
];

export default function CommunityGrid() {
  const [category, setCategory] = useState("Featured");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Get unique categories from projects
  const categories = [...new Set(communityProjects.map(p => p.category))];
  categories.unshift("Featured"); // Add Featured as first option
  
  // Filter projects based on selected category and search query
  const filteredProjects = communityProjects.filter(project => {
    const matchesCategory = category === "Featured" || project.category === category;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && (searchQuery === "" || matchesSearch);
  });

  return (
    <section className="w-full max-w-8xl bg-black mx-auto px-4 sm:px-6 lg:px-3 py-4">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Community Creations</h2>
        
        {/* Search and Filter Section */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search community projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <svg
              className="absolute right-3 top-3.5 h-5 w-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          
          <div className="flex-shrink-0 flex items-center">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full md:w-48 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        {/* Category Chips */}
        <div className="flex flex-wrap gap-2 mb-6 overflow-x-auto pb-2 -mx-2 px-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                category === cat
                  ? "bg-purple-600 text-white shadow-lg"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {cat} {category === cat && `(${cat === "Featured" ? communityProjects.length : filteredProjects.length})`}
            </button>
          ))}
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="text-center py-16 bg-gray-800/50 rounded-xl">
          <h3 className="text-xl font-medium text-gray-300">No projects found</h3>
          <p className="mt-2 text-gray-500">Try adjusting your search or filter criteria</p>
          <button 
            onClick={() => {
              setSearchQuery('');
              setCategory('Featured');
            }}
            className="mt-4 px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors duration-200"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-gray-800 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-700 hover:border-purple-500/30 hover:-translate-y-1"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/gradient-optimized.webp';
                  }}
                />
                
                {/* Featured Badge */}
                {project.isFeatured && (
                  <div className="absolute top-3 left-3 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded-full flex items-center">
                    <StarIcon className="w-3 h-3 mr-1" />
                    Featured
                  </div>
                )}
                
                {/* Remix Count */}
                <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full flex items-center">
                  <ArrowUpRightIcon className="w-3 h-3 mr-1" />
                  {project.remixes} Remixes
                </div>
                
                {/* Quick Actions Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity duration-300">
                  <button className="bg-white/90 text-gray-900 hover:bg-white rounded-full p-2 transition-transform hover:scale-110">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                  <button className="bg-purple-600 text-white hover:bg-purple-700 rounded-full p-2 transition-transform hover:scale-110">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M7.707 10.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V6h5a2 2 0 012 2v7a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h5v5.586l-1.293-1.293zM9 4a1 1 0 012 0v1H9V4z" />
                    </svg>
                  </button>
                  <button className="bg-white/90 text-gray-900 hover:bg-white rounded-full p-2 transition-transform hover:scale-110">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
                    </svg>
                  </button>
                </div>
              </div>
              
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-white line-clamp-1">{project.title}</h3>
                  <button 
                    className="text-gray-400 hover:text-yellow-400 transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      // Toggle like functionality would go here
                    }}
                  >
                    <StarIcon className="w-5 h-5" />
                  </button>
                </div>
                
                <p className="text-gray-300 text-sm mb-3 line-clamp-2">
                  {project.description}
                </p>
                
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-700">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center overflow-hidden mr-2">
                      <UserCircleIcon className="w-6 h-6 text-gray-400" />
                    </div>
                    <span className="text-sm text-gray-300">{project.creator}</span>
                  </div>
                  
                  <div className="flex items-center space-x-3 text-xs text-gray-400">
                    <span className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      {project.likes}
                    </span>
                    <span className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      {project.views}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}