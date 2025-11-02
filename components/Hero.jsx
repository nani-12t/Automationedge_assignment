// src/components/Hero.jsx
import { useState, useRef } from 'react';

export default function Hero() {
  const [isHovered, setIsHovered] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [file, setFile] = useState(null);
  const mediaRecorder = useRef(null);
  const [audioChunks, setAudioChunks] = useState([]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [activeChatId, setActiveChatId] = useState(null);
  const [copiedMessageId, setCopiedMessageId] = useState(null);
  const messagesContainerRef = useRef(null);
  const messagesEndRef = useRef(null);

  const handleStartBuilding = () => {
    // Handle start building action
    console.log('Start building clicked');
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      console.log('Image selected:', selectedFile.name);
      // You can add image preview and upload logic here
    }
  };

  const startRecording = () => {
    setIsRecording(true);
    // Initialize media recorder if not already done
    if (!mediaRecorder.current) {
      navigator.mediaDevices.getUserMedia({ audio: true })
        .then(stream => {
          const recorder = new MediaRecorder(stream);
          let audioChunks = [];

          recorder.ondataavailable = (e) => {
            audioChunks.push(e.data);
          };

          recorder.onstop = () => {
            const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
            // Handle the recorded audio blob
            console.log('Audio recorded:', audioBlob);
            audioChunks = [];
          };

          setMediaRecorder(recorder);
          recorder.start();
        })
        .catch(err => {
          console.error('Error accessing microphone:', err);
          setIsRecording(false);
        });
    } else if (mediaRecorder.state === 'inactive') {
      mediaRecorder.start();
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
    }
    setIsRecording(false);
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    handleSubmit({ preventDefault: () => {} });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const userInput = input.trim();
    if (!userInput) return;

    // Create user message
    const userMessage = { 
      role: 'user', 
      content: userInput,
      timestamp: new Date().toISOString()
    };
    
    // Add user message to chat
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');
    
    // Create a new chat if this is the first message
    const isNewChat = !activeChatId;
    const chatId = activeChatId || Date.now().toString();

    try {
      // Show typing indicator
      setMessages(prev => [...prev, { role: 'assistant', content: '...', isLoading: true }]);
      
      const response = await fetch(
        'https://router.huggingface.co/v1/chat/completions',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_HF_TOKEN}`,
            'x-api-key': import.meta.env.VITE_HF_TOKEN
          },
          body: JSON.stringify({
            model: "MiniMaxAI/MiniMax-M2:novita",
            messages: [
              {
                role: 'system',
                content: 'You are a helpful AI assistant. Keep your responses concise and helpful.'
              },
              ...updatedMessages.map(msg => ({
                role: msg.role,
                content: msg.content
              }))
            ],
            temperature: 0.7,
            max_tokens: 500,
            stream: false
          })
        }
      );

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const result = await response.json();
      const aiReply = result.choices?.[0]?.message?.content?.trim() || 
                     "I'm not sure how to respond to that.";
      
      // Remove typing indicator and add AI response
      const newMessages = [
        ...updatedMessages,
        { 
          role: 'assistant', 
          content: aiReply,
          timestamp: new Date().toISOString()
        }
      ];
      
      setMessages(newMessages);
      
      // Save to history
      onNewChat({
        id: chatId,
        prompt: userInput,
        messages: newMessages,
        timestamp: new Date().toISOString(),
        preview: userInput.slice(0, 50) + (userInput.length > 50 ? '...' : '')
      });

    } catch (error) {
      console.error('Error:', error);
      // Remove typing indicator and show error
      setMessages(prev => [
        ...prev.filter(m => !m.isLoading),
        { 
          role: 'assistant', 
          content: 'Sorry, I encountered an error. Please try again.',
          timestamp: new Date().toISOString()
        }
      ]);
    }
  };

  return (
    <>
      <div className="min-h-[70vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-white">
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
      <section className="flex flex-col bg-gray-900 text-white pt-8 md:pt-16">
      {/* Messages Container */}
      <div 
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto min-h-[60vh] max-h-[70vh]"
      >
        <div className="max-w-4xl mx-auto w-full p-4 space-y-6">
          {messages.length === 0 ? (
            <div className="h-full flex items-center justify-center p-4">
              <p className="text-gray-400">Send a message to start chatting</p>
            </div>
          ) : (
            messages.map((message, index) => (
              <div
                key={`${message.timestamp || index}-${index}`}
                className={`flex relative z-10 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-3xl rounded-2xl px-4 py-3 relative group ${
                    message.role === 'user' ? 'bg-purple-600' : 'bg-gray-800'
                  }`}
                >
                  <p className="whitespace-pre-wrap pr-6">{message.content}</p>
                  <button
                    onClick={() => copyToClipboard(message.content, message.timestamp || index)}
                    className="absolute right-2 top-2 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 hover:bg-black/30"
                    title="Copy to clipboard"
                  >
                    {copiedMessageId === (message.timestamp || index) ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
      
      {/* Input Bar */}
      <div className="relative mt-4 bg-gray-900/95 backdrop-blur-sm border-t border-gray-800 p-4">
        <div className="max-w-4xl mx-auto w-full">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-3 md:p-4 border border-purple-500/30">
            <div className="flex gap-2 items-center">
              {/* Image Upload */}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="img-up"
              />
              <label
                htmlFor="img-up"
                className="p-3 bg-gray-700 rounded-full cursor-pointer hover:bg-gray-600 transition"
              >
                <ImageIcon className="w-5 h-5 text-gray-300" />
              </label>

              {/* Mic Button */}
              <button
                onMouseDown={startRecording}
                onMouseUp={stopRecording}
                onTouchStart={startRecording}
                onTouchEnd={stopRecording}
                className={`p-3 rounded-full transition ${
                  isRecording ? "bg-red-500 animate-pulse" : "bg-gray-700 hover:bg-gray-600"
                }`}
              >
                <Mic className="w-5 h-5 text-white" />
              </button>

              {/* Message Input */}
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && !isLoading && sendMessage()}
                placeholder="Ask, upload, or speak..."
                className="flex-1 bg-gray-700/50 text-white placeholder-gray-400 text-base md:text-lg outline-none rounded-full min-h-[48px] sm:min-h-[48px] px-4 border border-transparent focus:border-purple-500 transition-colors"
              />

              {/* Send Button */}
              <button
                onClick={sendMessage}
                disabled={isLoading || !input.trim()}
                className="p-3 bg-purple-600 rounded-full disabled:opacity-50 hover:bg-purple-700 transition"
              >
                <Send className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
      </section>
    </>
  );
}