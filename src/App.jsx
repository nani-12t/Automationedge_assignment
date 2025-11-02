// src/App.jsx
import { useState } from "react";
import { Sparkles, X, Plus, Send, ChevronDown, MessageSquare } from "lucide-react";
import ProjectsGrid from "../components/ProjectsGrid";
import Chat from "../components/Chat";

export default function App() {
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I'm your AI assistant. How can I help you today?",
      timestamp: new Date().toISOString(),
    },
  ]);
  const [activeChatId, setActiveChatId] = useState(null);

  const handleNewMessage = (newMessage) => {
    setMessages(prev => [...prev, newMessage]);
  };

  return (
    <div className="min-h-screen text-white font-sans">
      {/* ────────────────────── Header ────────────────────── */}
      <header className="sticky top-0 z-40 bg-[#0B0D12]/90 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-300 to-pink-400 bg-clip-text text-transparent">
                Lovable
              </h1>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#community" className="text-gray-300 hover:text-white transition">
                Community
              </a>
              <a href="#pricing" className="text-gray-300 hover:text-white transition">
                Pricing
              </a>
              <a href="#enterprise" className="text-gray-300 hover:text-white transition">
                Enterprise
              </a>
            </nav>

            {/* Auth buttons */}
            <div className="flex items-center space-x-3">
              <button className="text-gray-300 hover:text-white text-sm font-medium">
                Log in
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-md text-sm font-medium transition">
                Get started
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ────────────────────── Hero ────────────────────── */}
      <section className="relative overflow-hidden hero-vignette fade-bottom min-h-[90vh] md:min-h-screen">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 flex items-center justify-center">
          <div className="text-center">
            {/* Badge */}
            <button 
              onClick={() => setShowChat(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-full text-sm font-medium text-white mb-6 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              Start Chatting
            </button>

            <h1 className="text-5xl sm:text-6xl md:text-7xl text-black font-extrabold tracking-tight">
              Build something{" "}
              <span className="inline-block bg-gradient-to-r from-purple-600 to-pink-900 bg-clip-text text-transparent">
                Lovable
              </span>
            </h1>
            <p className="mt-4 font-bold text-black max-w-2xl mx-auto text-lg ">
              Create apps and websites by chatting with AI
            </p>

            {/* Chat input mock (glass, no image attach) */}
            <div className="mt-12 max-w-3xl mx-auto">
              <div className="relative bg-[#0f1115]/80 backdrop-blur-xl rounded-2xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)] p-3 sm:p-4 flex items-center gap-3">
                <div className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/10">
                  <Plus className="w-4 h-4 text-gray-300" />
                </div>
                <span className="text-gray-400 text-sm sm:text-base">Ask Lovable to create a web app...</span>
                <div className="flex items-center gap-3 ml-auto">
                  <span className="text-xs text-gray-400 px-2 py-1 rounded-full bg-white/5 border border-white/10">Public</span>
                  <button className="w-9 h-9 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 grid place-items-center transition">
                    <Send className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────── Community Section ────────────────────── */}
      <section id="community" className="py-15">
        <div className="bg-black w-[96%] max-w-9xl mx-auto px-2 sm:px-4">
          <div className="panel">
            <ProjectsGrid />
          </div>
        </div>
      </section>

      {/* ────────────────────── Pricing Section ──────────────────────── */}
      <section id="pricing" className="py-17">
        <div className="max-w-7xl bg-black mx-auto px-4 sm:px-6 lg:px-8">
          <div className="panel p-6 sm:p-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold">Pricing</h2>
            <p className="text-gray-400 mt-2">Simple plans that scale with you</p>
          </div>

          <div className="grid grid-cols-1 bg-black md:grid-cols-3 gap-6">
            {/* Free */}
            <div className="rounded-2xl bg-[#0B0D12] border border-white/10 p-6">
              <h3 className="text-xl font-semibold mb-1">Starter</h3>
              <p className="text-gray-400 mb-6">For trying things out</p>
              <div className="text-4xl font-extrabold">$0<span className="text-base font-medium text-gray-400">/mo</span></div>
              <ul className="mt-6 space-y-3 text-sm text-gray-300">
                <li>• 5 chats/day</li>
                <li>• Community templates</li>
                <li>• Basic export</li>
              </ul>
              <button className="mt-8 w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition">Get started</button>
            </div>

            {/* Pro */}
            <div className="rounded-2xl bg-gradient-to-b from-purple-600/10 to-pink-600/10 border border-purple-500/30 p-6 relative overflow-hidden">
              <div className="absolute inset-0 pointer-events-none" style={{background:"radial-gradient(60%_60%_at_50%_0%,rgba(168,85,247,.15),transparent 60%)"}} />
              <h3 className="text-xl font-semibold mb-1">Pro</h3>
              <p className="text-gray-400 mb-6">For builders and teams</p>
              <div className="text-4xl font-extrabold">$19<span className="text-base font-medium text-gray-400">/mo</span></div>
              <ul className="mt-6 space-y-3 text-sm text-gray-300">
                <li>• Unlimited chats</li>
                <li>• Private projects</li>
                <li>• Priority generation</li>
              </ul>
              <button className="mt-8 w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition">Upgrade</button>
            </div>

            {/* Team */}
            <div className="rounded-2xl bg-[#0B0D12] border border-white/10 p-6">
              <h3 className="text-xl font-semibold mb-1">Team</h3>
              <p className="text-gray-400 mb-6">For small companies</p>
              <div className="text-4xl font-extrabold">$49<span className="text-base font-medium text-gray-400">/mo</span></div>
              <ul className="mt-6 space-y-3 text-sm text-gray-300">
                <li>• 5 seats included</li>
                <li>• Shared libraries</li>
                <li>• Admin controls</li>
              </ul>
              <button className="mt-8 w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition">Contact sales</button>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* ────────────────────── Enterprise Section ───────────────────── */}
      <section id="enterprise" className="py-20">
        <div className="max-w-7xl bg-black mx-auto px-4 sm:px-6 lg:px-8">
          <div className="panel p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="rounded-2xl bg-[#0B0D12] border border-white/10 p-8">
              <h3 className="text-3xl font-extrabold mb-3">Enterprise</h3>
              <p className="text-gray-400 mb-6">Security, compliance, and scale for large organizations.</p>
              <ul className="space-y-3 text-sm text-gray-300">
                <li>• SSO and SCIM</li>
                <li>• Dedicated support</li>
                <li>• Private cloud options</li>
                <li>• Custom SLAs and limits</li>
              </ul>
              <div className="mt-8 flex gap-3">
                <button className="px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">Talk to us</button>
                <button className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10">Download deck</button>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 overflow-hidden">
              <div className="aspect-[16/10] w-full">
                <img
src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&q=80&w=1600&auto=format&fit=crop"                  alt="Enterprise showcase"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

      {/* Chat Modal */}
      {showChat && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" 
            onClick={() => setShowChat(false)}
          ></div>
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="relative w-full max-w-4xl h-[90vh] bg-black/30 backdrop-blur-lg rounded-xl shadow-2xl flex flex-col overflow-hidden border border-white/10">
              <Chat 
                messages={messages}
                onNewMessage={handleNewMessage}
                activeChatId={activeChatId}
                onClose={() => setShowChat(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* ────────────────────── Footer (optional) ────────────────────── */}
      <footer className="bg-gray-950 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-sm text-gray-400">
            {[
              ["Company", "Careers", "Press & media", "Enterprise", "Security", "Trust center", "Partnerships"],
              ["Product", "Pricing", "Student discount", "Solutions", "Connections", "Import from Figma", "Changelog", "Status"],
              ["Resources", "Learn", "Guides", "How-to guides", "Videos", "Blog", "Support"],
              ["Legal", "Privacy policy", "Cookie settings", "Terms of Service", "Platform rules", "Report abuse", "Report security concerns"],
              ["Community", "Become a partner", "Hire a partner", "Affiliates", "Merch", "Discord", "Reddit", "X / Twitter", "YouTube", "LinkedIn"],
            ].map((col, i) => (
              <div key={i}>
                <h4 className="font-medium text-white mb-3">{col[0]}</h4>
                <ul className="space-y-2">
                  {col.slice(1).map((item) => (
                    <li key={item}>
                      <a href="#" className="hover:text-white transition">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 flex items-center justify-between text-xs text-gray-500">
            <span>© 2025 Lovable, Inc.</span>
            <select className="bg-transparent border border-gray-700 rounded px-2 py-1">
              <option>EN</option>
            </select>
          </div>
        </div>
      </footer>
    </div>
  );
}






