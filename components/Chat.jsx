import { useState, useRef, useEffect } from "react";
import {
  Send,
  Copy,
  Check,
  Sparkles,
  Users,
  MessageSquare,
  Code,
  X,
} from "lucide-react";

export default function Chat({
  messages = [],
  onNewMessage,
  onClose,               // new prop
}) {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const endRef = useRef(null);
  // no fileRef needed (no upload)

  // ---- scroll to bottom -------------------------------------------------
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ---- copy -------------------------------------------------------------
  const copy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // ---- file upload (disabled) ------------------------------------------
  // no image/file upload support; paperclip removed

  // ---- submit -----------------------------------------------------------
  const submit = async (e) => {
    e.preventDefault();
    const txt = input.trim();
    if (!txt || isLoading) return;

    const userMsg = { role: "user", content: txt, timestamp: new Date().toISOString() };
    onNewMessage(userMsg);
    setInput("");
    setIsLoading(true);

    // show typing bubble
    onNewMessage({ role: "assistant", content: "...", isTyping: true });

    try {
      const res = await fetch("https://router.huggingface.co/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_HF_TOKEN}`,
        },
        body: JSON.stringify({
          model: "MiniMaxAI/MiniMax-M2:novita",
          messages: [
            { role: "system", content: "You are a helpful AI. Keep answers short." },
            ...messages.slice(-10).map((m) => ({ role: m.role, content: m.content })),
            { role: "user", content: txt },
          ],
          temperature: 0.7,
          max_tokens: 500,
        }),
      });

      const data = await res.json();
      const reply = data.choices?.[0]?.message?.content?.trim() || "I’m not sure.";

      // **replace** the typing bubble with the real answer
      onNewMessage({ role: "assistant", content: reply, timestamp: new Date().toISOString() });
    } catch (err) {
      onNewMessage({
        role: "assistant",
        content: "Sorry, something went wrong.",
        timestamp: new Date().toISOString(),
      });
    } finally {
      setIsLoading(false);
    }
  };

  // ------------------------------------------------------------------------
  return (
    <div className="flex flex-col h-full bg-black text-white">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-gray-800 bg-gradient-to-b from-black/80 to-black/40 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 p-0.5">
            <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-purple-400" />
            </div>
          </div>
          <div>
            <h2 className="text-base font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Lovable AI
            </h2>
            <p className="text-xs text-green-400 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              Online
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-2 rounded-full hover:bg-gray-800 transition-all hover:scale-110"
          aria-label="Close chat"
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-gradient-to-b from-black via-purple-900/5 to-black">
        {messages.length === 0 ? (
          <EmptyState setInput={setInput} />
        ) : (
          <MessageList
            messages={messages}
            isLoading={isLoading}
            copiedId={copiedId}
            copy={copy}
            endRef={endRef}
          />
        )}
      </div>

      {/* Input */}
      <form
        onSubmit={submit}
        className="p-4 bg-gradient-to-t from-black via-black/95 to-transparent border-t border-gray-800"
      >
        <div className="max-w-4xl mx-auto relative flex items-center bg-gray-900/50 backdrop-blur-xl rounded-2xl border border-gray-700/50 focus-within:border-purple-500/50 focus-within:ring-2 focus-within:ring-purple-500/20 transition-all">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Lovable to build anything..."
            className="w-full bg-transparent py-4 pl-5 pr-12 text-white placeholder-gray-500 focus:outline-none"
            disabled={isLoading}
          />
          <div className="absolute right-3 flex items-center">
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="p-2.5 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white disabled:from-gray-700 disabled:to-gray-600 disabled:text-gray-400 transition-all hover:shadow-lg hover:shadow-purple-500/25 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
        <p className="text-center text-xs text-gray-500 mt-2">
          Lovable may produce inaccurate info. Always verify.
        </p>
      </form>
    </div>
  );
}

/* --------------------------------------------------------------------- */
function EmptyState({ setInput }) {
  const suggestions = [
    "Build a landing page with AI",
    "Help me fix this React bug",
    "Generate a Figma design",
    "What can you build?",
  ];
  const community = [
    { icon: <MessageSquare className="h-6 w-6 text-cyan-400" />, title: "Discord", href: "#" },
    { icon: <Code className="h-6 w-6 text-green-400" />, title: "GitHub", href: "#" },
    { icon: <Users className="h-6 w-6 text-purple-400" />, title: "Meetups", href: "#" },
  ];

  return (
    <div className="flex-1 flex items-center justify-center p-6 bg-transparent">
      <div className="max-w-3xl w-full space-y-10 text-center bg-transparent">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-600/30 to-pink-600/30 backdrop-blur-sm mb-6 animate-pulse">
          <Sparkles className="w-10 h-10 text-purple-200" />
        </div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent">
          How can I help?
        </h1>

        {/* Community cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          {community.map((c, i) => (
            <a
              key={i}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 rounded-2xl bg-black/30 backdrop-blur-md border border-white/10 hover:border-purple-500/50 transition-all hover:scale-105"
            >
              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-purple-600/20 to-pink-600/20 group-hover:from-purple-500/30 group-hover:to-pink-500/30 transition-all">
                  {c.icon}
                </div>
                <h3 className="font-semibold text-white group-hover:text-purple-300 transition-colors">
                  {c.title}
                </h3>
              </div>
            </a>
          ))}
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
          {suggestions.map((t, i) => (
            <button
              key={i}
              onClick={() => setInput(t)}
              className="text-left p-4 rounded-xl bg-black/30 backdrop-blur-md border border-white/10 hover:border-purple-500/50 hover:bg-purple-900/30 transition-all"
            >
              <p className="text-sm text-gray-300">{t}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------- */
function MessageList({ messages, isLoading, copiedId, copy, endRef }) {
  // filter out the typing bubble when a real answer exists
  const filtered = messages.filter((m) => !m.isTyping || isLoading);

  return (
    <div className="max-w-4xl mx-auto space-y-4 pb-6">
      {filtered.map((m, i) => (
        <div
          key={i}
          className={`flex ${m.role === "user" ? "justify-end" : "justify-start"} group`}
        >
          <div
            className={`relative max-w-xl rounded-2xl px-5 py-3.5 transition-all ${
              m.role === "user"
                ? "bg-gradient-to-r from-purple-600/90 to-pink-600/90 text-white shadow-lg shadow-purple-500/20"
                : "bg-black/40 backdrop-blur-md text-gray-100 border border-white/10"
            }`}
          >
            {m.isTyping ? (
              <div className="flex gap-1.5">
                {[0, 1, 2].map((d) => (
                  <div
                    key={d}
                    className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: `${d * 100}ms` }}
                  />
                ))}
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium opacity-70">
                    {m.role === "user" ? "You" : "Lovable AI"}
                  </span>
                  <button
                    onClick={() => copy(m.content, i)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 -mr-2"
                  >
                    {copiedId === i ? (
                      <Check className="w-4 h-4 text-green-400" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-400 hover:text-white" />
                    )}
                  </button>
                </div>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.content}</p>
              </>
            )}
          </div>
        </div>
      ))}
      <div ref={endRef} />
    </div>
  );
}