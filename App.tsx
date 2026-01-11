
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { generateResponse, speakText, decodeAudioData } from './geminiService';
import { CLASSIC_RANT, ClassroomIcon } from './constants';
import { TeacherState } from './types';

const App: React.FC = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'teacher', text: string }[]>([
    { role: 'teacher', text: CLASSIC_RANT }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [teacherState, setTeacherState] = useState<TeacherState>(TeacherState.ANGRY);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  const playAudio = async (text: string) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    }
    
    setIsAudioPlaying(true);
    const audioBytes = await speakText(text);
    
    if (audioBytes && audioContextRef.current) {
      const buffer = await decodeAudioData(audioBytes, audioContextRef.current);
      const source = audioContextRef.current.createBufferSource();
      source.buffer = buffer;
      source.connect(audioContextRef.current.destination);
      source.onended = () => setIsAudioPlaying(false);
      source.start();
    } else {
      setIsAudioPlaying(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isProcessing) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsProcessing(true);
    setTeacherState(TeacherState.SUSPICIOUS);

    try {
      const response = await generateResponse(userMsg);
      setMessages(prev => [...prev, { role: 'teacher', text: response }]);
      setTeacherState(TeacherState.ANGRY);
      await playAudio(response);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'teacher', text: "اش هاد التخربيق؟ عاود من الاول!" }]);
    } finally {
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Initial rant audio on first user click to bypass autoplay restrictions
  const startClass = async () => {
    if (messages.length === 1 && !isAudioPlaying) {
      await playAudio(CLASSIC_RANT);
    }
  };

  return (
    <div className="min-h-screen bg-stone-900 text-stone-100 flex flex-col items-center p-4 sm:p-8">
      {/* Header */}
      <header className="w-full max-w-4xl flex justify-between items-center mb-8 border-b border-stone-700 pb-4">
        <div className="flex items-center gap-3">
          <div className="bg-red-600 p-2 rounded-lg">
            <ClassroomIcon />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Si Mohammed</h1>
            <p className="text-sm text-stone-400">30 Years of Experience • High School Physics</p>
          </div>
        </div>
        <div className="hidden sm:block text-right">
          <p className="text-xs uppercase tracking-widest text-stone-500">Current Mood</p>
          <p className={`font-bold ${teacherState === TeacherState.ANGRY ? 'text-red-500' : 'text-yellow-500'}`}>
            {teacherState.toUpperCase()}
          </p>
        </div>
      </header>

      <main className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-8 flex-grow overflow-hidden">
        {/* Visual Section */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className={`relative w-full aspect-square bg-stone-800 rounded-3xl overflow-hidden border-4 ${isAudioPlaying ? 'border-red-600 shake' : 'border-stone-700'} shadow-2xl`}>
            <img 
              src="https://picsum.photos/seed/teacher/600/600" 
              alt="Angry Teacher" 
              className={`w-full h-full object-cover transition-transform duration-500 ${isAudioPlaying ? 'scale-110' : 'scale-100'}`}
            />
            {isAudioPlaying && (
              <div className="absolute inset-0 bg-red-600/10 flex items-center justify-center pointer-events-none">
                <div className="flex gap-1">
                  <div className="w-1 h-8 bg-white animate-pulse"></div>
                  <div className="w-1 h-12 bg-white animate-pulse" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-1 h-16 bg-white animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-1 h-12 bg-white animate-pulse" style={{animationDelay: '0.3s'}}></div>
                  <div className="w-1 h-8 bg-white animate-pulse" style={{animationDelay: '0.4s'}}></div>
                </div>
              </div>
            )}
            <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md p-4 rounded-xl border border-white/10">
              <p className="text-xs text-stone-400 uppercase font-semibold mb-1">Status</p>
              <p className="text-sm leading-tight italic">
                {isProcessing ? "Analyzing your lies..." : isAudioPlaying ? "Ranting in progress..." : "Staring at you intensely."}
              </p>
            </div>
          </div>
          
          <button 
            onClick={startClass}
            className="mt-6 w-full py-3 bg-red-700 hover:bg-red-600 transition-colors rounded-xl font-bold uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <span className="text-xl">📢</span> Listen to the Legend
          </button>
        </div>

        {/* Chat Section */}
        <div className="lg:col-span-7 flex flex-col h-[600px] bg-stone-800 rounded-3xl border border-stone-700 shadow-xl">
          <div className="p-4 border-b border-stone-700 flex justify-between items-center bg-stone-800/50 rounded-t-3xl">
            <h2 className="font-bold flex items-center gap-2 text-stone-300">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Classroom Dialogue
            </h2>
            <button 
              onClick={() => setMessages([{ role: 'teacher', text: CLASSIC_RANT }])}
              className="text-xs text-stone-500 hover:text-stone-300 transition-colors"
            >
              Reset Class
            </button>
          </div>

          <div ref={scrollRef} className="flex-grow overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[85%] p-4 rounded-2xl shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-stone-700 text-stone-100 rounded-tr-none' 
                      : 'bg-red-950/30 border border-red-900/50 text-red-100 rounded-tl-none arabic-text text-xl'
                  }`}
                >
                  <p className={msg.role === 'teacher' ? 'leading-relaxed' : 'text-sm'}>
                    {msg.text}
                  </p>
                </div>
              </div>
            ))}
            {isProcessing && (
              <div className="flex justify-start">
                <div className="bg-stone-700/50 p-4 rounded-2xl rounded-tl-none animate-pulse">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-stone-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-stone-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-stone-500 rounded-full"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-stone-800 rounded-b-3xl border-t border-stone-700">
            <div className="flex gap-2">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Explain why you got 20/20..."
                className="flex-grow bg-stone-900 border border-stone-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all text-stone-100"
              />
              <button 
                onClick={handleSend}
                disabled={isProcessing}
                className="bg-red-600 hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg active:scale-95"
              >
                Submit
              </button>
            </div>
            <p className="text-[10px] text-stone-500 mt-2 text-center">
              Warning: Si Mohammed is very sensitive to lies. Talk at your own risk.
            </p>
          </div>
        </div>
      </main>

      <footer className="mt-8 text-stone-600 text-xs">
        <p>© 2024 Lycée Al-Amal - Moroccan Teacher Simulator</p>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #444;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}</style>
    </div>
  );
};

export default App;
