import { useEffect, useMemo, useState } from 'react';

const filterTabs = [
  'Featured',
  'Discover',
  'Internal Tools',
  'Website',
  'Personal',
  'Consumer App',
  'SaaS App',
  'Prototype',
];






const allProjects = [
  {
    id: 1,
    title: 'AI Chat Interface',
    description: 'A modern chat interface with AI integration and real-time responses',
    image:
      'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['React', 'AI', 'Chat'],
    category: 'Featured',
  },
  {
    id: 2,
    title: 'E-commerce Dashboard',
    description: 'Analytics dashboard for e-commerce stores with sales tracking',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Dashboard', 'Analytics', 'React'],
    category: 'Internal Tools',
  },
  {
    id: 3,
    title: 'Mobile Task Manager',
    description: 'Task management app for mobile devices with sync across platforms',
    image:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Mobile', 'Productivity', 'React Native'],
    category: 'Consumer App',
  },
  {
    id: 4,
    title: 'SaaS Landing Page',
    description: 'High-converting landing page for a SaaS product with animations',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Landing Page', 'SaaS', 'Tailwind'],
    category: 'Website',
  },
  {
    id: 5,
    title: 'Digital Art Gallery',
    description: 'Interactive gallery for showcasing digital artwork and NFTs',
    image:
      'https://images.unsplash.com/photo-1541701494587-c802e3f7b1fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Art', 'Gallery', 'Next.js'],
    category: 'Personal',
  },
  {
    id: 6,
    title: 'Real Estate Platform',
    description: 'Property listing platform with map integration and filters',
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Real Estate', 'Maps', 'React'],
    category: 'SaaS App',
  },
  {
    id: 7,
    title: 'Fitness Tracker App',
    description: 'Track workouts, calories, and progress with beautiful charts',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac68b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Fitness', 'Health', 'Mobile'],
    category: 'Consumer App',
  },
  {
    id: 8,
    title: 'Crypto Portfolio',
    description: 'Track your cryptocurrency investments in real-time',
    image:
      'https://images.unsplash.com/photo-1621504450181-5d356f61d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Crypto', 'Finance', 'Dashboard'],
    category: 'Internal Tools',
  },
  {
    id: 9,
    title: 'Event Booking System',
    description: 'Book and manage events with calendar and payment integration',
    image:
      'https://images.unsplash.com/photo-1505373877841-8d25f771d0b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Events', 'Booking', 'Fullstack'],
    category: 'SaaS App',
  },
  {
    id: 10,
    title: 'Design System UI Kit',
    description: 'Reusable components and design tokens for consistent UI',
    image:
      'https://images.unsplash.com/photo-1558655146-9f40138edfeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Design System', 'UI', 'Figma'],
    category: 'Prototype',
  },
];

export default function ProjectsGrid() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('Featured');
  const [availableIds, setAvailableIds] = useState(new Set());
  const [checkedImages, setCheckedImages] = useState(false);

  useEffect(() => {
    let mounted = true;
    const checkImage = (src) =>
      new Promise((resolve) => {
        const img = new Image();
        const done = (ok) => resolve(!!ok);
        const timer = setTimeout(() => done(false), 8000);
        img.onload = () => {
          clearTimeout(timer);
          done(true);
        };
        img.onerror = () => {
          clearTimeout(timer);
          done(false);
        };
        img.referrerPolicy = 'no-referrer';
        img.decoding = 'async';
        img.loading = 'eager';
        img.src = src;
      });

    (async () => {
      const results = await Promise.all(
        allProjects.map(async (p) => [p.id, await checkImage(p.image)])
      );
      if (!mounted) return;
      const okIds = new Set(results.filter(([, ok]) => ok).map(([id]) => id));
      setAvailableIds(okIds);
      setCheckedImages(true);
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const filtered = allProjects.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()));
    
    const matchesTab = activeTab === 'Featured' || p.category === activeTab;
    
    return matchesSearch && matchesTab;
  });

  const usable = useMemo(() => {
    if (!checkedImages || availableIds.size === 0) return filtered;
    return filtered.filter((p) => availableIds.has(p.id));
  }, [filtered, availableIds, checkedImages]);

  return (
    <section className="w-full mx-auto px-2 sm:px-4 lg:px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">From the Community</h2>
        <p className="text-gray-400">Explore inspiring projects built by developers</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-700">
        {filterTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium transition-colors relative ${
              activeTab === tab
                ? 'text-purple-400'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-400"></span>
            )}
          </button>
        ))}
        <div className="flex-1"></div>
        <a href="#" className="text-sm text-purple-400 hover:text-purple-300 self-center">
          View all →
        </a>
      </div>

      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-3 pl-11 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
          />
          <svg
            className="absolute left-3 top-3.5 h-5 w-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <button
          onClick={() => {
            setSearch('');
            setActiveTab('Featured');
          }}
          className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors duration-200 flex-shrink-0"
        >
          Clear Filters
        </button>
      </div>

      {/* Projects */}
      {usable.length === 0 ? (
        <div className="text-center py-16">
          <div className="bg-gray-800 border-2 border-dashed border-gray-700 rounded-xl w-24 h-24 mx-auto mb-4 flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0V8a2 2 0 00-2-2h-3.5M4 13V8a2 2 0 012-2h3.5m11 0l-4-4m-7 4l4-4" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-300">No projects found</h3>
          <p className="mt-2 text-gray-500">Try adjusting your search or filter criteria</p>
        </div>
      ) : (
        <>
          {/* Mobile carousel */}
          <div className="md:hidden -mx-4 px-4 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none]">
            <div className="flex gap-4 snap-x snap-mandatory">
              {usable.map((project) => (
                <div
                  key={project.id}
                  className="min-w-[280px] snap-start group bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-purple-500 transition-all duration-300 hover:shadow-xl"
                >
                  <div className="relative h-40 overflow-hidden bg-gray-900">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/gradient-optimized.webp";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60"></div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-base font-bold text-white mb-1 line-clamp-1 group-hover:text-purple-400 transition-colors">{project.title}</h3>
                    <p className="text-gray-400 text-xs mb-3 line-clamp-2">{project.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{project.category}</span>
                      <button className="text-purple-400 hover:text-purple-300 text-sm font-medium flex items-center gap-1 group">
                        View
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop grid */}
          <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {usable.map((project) => (
              <div
                key={project.id}
                className="group bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-purple-500 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden bg-gray-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/gradient-optimized.webp";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60"></div>
                  <div className="absolute bottom-3 left-3 flex gap-1">
                    {project.tags.slice(0, 2).map((tag, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 bg-purple-600 bg-opacity-80 text-xs font-medium text-white rounded-full backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 2 && (
                      <span className="px-2 py-0.5 bg-gray-700 bg-opacity-80 text-xs font-medium text-gray-300 rounded-full backdrop-blur-sm">
                        +{project.tags.length - 2}
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-bold text-white mb-1 line-clamp-1 group-hover:text-purple-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-3 line-clamp-2">{project.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{project.category}</span>
                    <button className="text-purple-400 hover:text-purple-300 text-sm font-medium flex items-center gap-1 group">
                      View Project
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Show More */}
      {filtered.length > 0 && (
        <div className="text-center mt-10">
          <button className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded-lg transition-colors duration-200 border border-gray-700">
            Show more
          </button>
        </div>
      )}
    </section>
  );
}