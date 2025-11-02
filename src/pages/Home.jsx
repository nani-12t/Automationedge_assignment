import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';

const features = [
  {
    icon: '🚀',
    title: 'Lightning Fast',
    description: 'Build beautiful UIs with pre-built components that work seamlessly together.'
  },
  {
    icon: '🎨',
    title: 'Customizable',
    description: 'Easily customize components to match your brand with our design system.'
  },
  {
    icon: '🔌',
    title: 'Plug & Play',
    description: 'Quickly integrate with your existing projects using our simple API.'
  },
  {
    icon: '📱',
    title: 'Fully Responsive',
    description: 'Looks great on all devices, from mobile to desktop.'
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-blue-900/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
              Build Beautiful UIs Faster
            </h1>
            <p className="mt-6 text-xl text-gray-300 max-w-3xl mx-auto">
              Lovable UI is a collection of beautifully designed, accessible, and customizable React components to help you build modern web applications with ease.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                <Link to="/app">Get Started</Link>
              </Button>
              <Button variant="outline" size="lg" className="border-gray-600 text-white hover:bg-gray-800">
                View Components
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white">Why Choose Lovable UI?</h2>
            <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
              Everything you need to build modern, accessible, and beautiful user interfaces.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-800/50 p-6 rounded-xl hover:bg-gray-800/80 transition-all duration-300">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-900/30 to-blue-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to get started?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of developers building amazing UIs with Lovable UI.
          </p>
          <Button asChild size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
            <Link to="/app">Start Building for Free</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
