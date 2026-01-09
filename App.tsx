
import React, { useState, useRef, useEffect } from 'react';
import { Message, PMBOKCategory } from './types';
import { getPMBOKResponse } from './services/geminiService';
import { ChatBubble } from './components/ChatBubble';

const QUICK_PROMPTS = [
  { label: 'Simple Definition', query: 'What is PMBOK 6.5 in simple words?' },
  { label: 'Inputs Needed', query: 'What are the inputs for Monitor and Control Resources?' },
  { label: 'Tools to Use', query: 'What tools and techniques are used in 6.5?' },
  { label: 'Final Outputs', query: 'What do we get at the end (outputs)?' },
  { label: 'Real Example', query: 'Give me a construction example of resource control.' },
  { label: 'Common Problems', query: 'What are the typical problems in resource control?' },
];

function App() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hey! I'm your PMBOK 6.5 study buddy. I only talk about 'Monitor and Control Resources'. Ask me anything about it!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (query?: string) => {
    const textToSend = query || input;
    if (!textToSend.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: textToSend };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const history = messages.map(m => ({ role: m.role, content: m.content }));
    const aiResponse = await getPMBOKResponse(textToSend, history);

    setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 max-w-2xl mx-auto border-x border-gray-200 shadow-xl overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 p-4 sticky top-0 z-10 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
          6.5
        </div>
        <div>
          <h1 className="font-bold text-gray-900 leading-none">Resource Control Assistant</h1>
          <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider">PMBOK Guide Section 6.5</p>
        </div>
      </header>

      {/* Chat Area */}
      <main 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-2 scroll-smooth"
      >
        {messages.map((msg, i) => (
          <ChatBubble key={i} message={msg} />
        ))}
        {isLoading && (
          <div className="flex justify-start mb-4">
            <div className="bg-white border border-gray-200 px-4 py-3 rounded-2xl rounded-bl-none shadow-sm italic text-gray-400 text-sm">
              Checking the guide...
            </div>
          </div>
        )}
      </main>

      {/* Quick Prompts */}
      <div className="px-4 pb-2">
        <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {QUICK_PROMPTS.map((p, i) => (
            <button
              key={i}
              onClick={() => handleSend(p.query)}
              className="whitespace-nowrap bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-blue-100 hover:bg-blue-100 transition-colors"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <footer className="p-4 bg-white border-t border-gray-200">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about Monitor & Control Resources..."
            className="flex-1 bg-gray-100 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
          <button
            onClick={() => handleSend()}
            disabled={isLoading || !input.trim()}
            className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-colors shadow-md active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </button>
        </div>
        <p className="text-[10px] text-center text-gray-400 mt-2">
          Specific to PMBOK Guide Section 6.5. Study purpose only.
        </p>
      </footer>
    </div>
  );
}

export default App;
