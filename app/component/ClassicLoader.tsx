const Loader = () => {
  return (
    <div className="fixed inset-0 bg-[#0a0a0f] flex items-center justify-center z-50">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="particle-1 absolute w-1 h-1 bg-blue-500/30 rounded-full animate-float-1"></div>
        <div className="particle-2 absolute w-1 h-1 bg-purple-500/30 rounded-full animate-float-2"></div>
        <div className="particle-3 absolute w-1 h-1 bg-cyan-500/30 rounded-full animate-float-3"></div>
      </div>

      {/* Main loader container */}
      <div className="relative">
        {/* Outer rotating ring */}
        <div className="w-32 h-32 rounded-full border-4 border-transparent border-t-blue-500 border-r-purple-500 animate-spin-slow"></div>
        
        {/* Middle pulsing ring */}
        <div className="absolute inset-3 w-24 h-24 rounded-full border-4 border-transparent border-l-cyan-400 border-b-pink-400 animate-spin-reverse"></div>
        
        {/* Inner glowing core */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-full animate-pulse-glow blur-sm"></div>
          <div className="absolute w-8 h-8 bg-white rounded-full animate-pulse"></div>
        </div>

        {/* Loading text */}
        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
          <p className="text-gray-400 text-sm font-light tracking-[0.3em] uppercase animate-pulse-text">
            Loading
            <span className="animate-dots">.</span>
            <span className="animate-dots" style={{animationDelay: '0.2s'}}>.</span>
            <span className="animate-dots" style={{animationDelay: '0.4s'}}>.</span>
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        @keyframes pulse-glow {
          0%, 100% { 
            transform: scale(1);
            opacity: 0.5;
          }
          50% { 
            transform: scale(1.2);
            opacity: 0.8;
          }
        }

        @keyframes pulse-text {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        @keyframes dots {
          0%, 20% { opacity: 0; }
          50% { opacity: 1; }
          100% { opacity: 0; }
        }

        @keyframes float-1 {
          0% { transform: translate(10vw, 10vh); }
          25% { transform: translate(80vw, 30vh); }
          50% { transform: translate(70vw, 80vh); }
          75% { transform: translate(20vw, 70vh); }
          100% { transform: translate(10vw, 10vh); }
        }

        @keyframes float-2 {
          0% { transform: translate(80vw, 20vh); }
          33% { transform: translate(30vw, 60vh); }
          66% { transform: translate(60vw, 90vh); }
          100% { transform: translate(80vw, 20vh); }
        }

        @keyframes float-3 {
          0% { transform: translate(50vw, 90vh); }
          40% { transform: translate(90vw, 50vh); }
          80% { transform: translate(20vw, 40vh); }
          100% { transform: translate(50vw, 90vh); }
        }

        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }

        .animate-spin-reverse {
          animation: spin-reverse 2s linear infinite;
        }

        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }

        .animate-pulse-text {
          animation: pulse-text 2s ease-in-out infinite;
        }

        .animate-dots {
          animation: dots 1.5s ease-in-out infinite;
        }

        .animate-float-1 {
          animation: float-1 20s ease-in-out infinite;
        }

        .animate-float-2 {
          animation: float-2 25s ease-in-out infinite;
        }

        .animate-float-3 {
          animation: float-3 30s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Loader;