import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Glows */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Content */}
      <main className="max-w-4xl text-center z-10 space-y-8">
        <div className="inline-block px-4 py-1.5 mb-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-sm font-medium text-purple-400 animate-fade-in">
          ✨ Introducing AI Chat v2.0
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[1.1]">
          Experience the <br /> 
          <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
            Future of Conversation
          </span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Unlock limitless possibilities with our advanced AI assistant. 
          Get instant answers, creative inspiration, and professional support in one sleek interface.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center pt-8">
          <Link 
            href="/chat" 
            className="group relative px-8 py-4 bg-red-500 text-black font-bold rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.2)]"
          >
            Start Chatting Now
            <span className="ml-2 transition-transform group-hover:translate-x-1 inline-block">→</span>
          </Link>
          
          <button className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-2xl transition-all border border-white/10 backdrop-blur-sm">
            Watch Demo
          </button>
        </div>

        {/* Feature Cards Teaser */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-20">
          {[
            { icon: "⚡", title: "Instant Response", desc: "No more waiting for answers." },
            { icon: "🛡️", title: "Private & Secure", desc: "Your data stays with you." },
            { icon: "🧠", title: "Smart Logic", desc: "Advanced reasoning capabilities." }
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-sm text-left hover:border-white/10 transition-colors">
              <div className="text-2xl mb-3">{item.icon}</div>
              <h3 className="font-bold text-white mb-1">{item.title}</h3>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="absolute bottom-8 text-gray-600 text-sm">
        &copy; 2026 AI Chat Assistant. All rights reserved.
      </footer>
    </div>
  );
}
