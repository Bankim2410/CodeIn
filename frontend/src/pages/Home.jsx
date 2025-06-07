import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Sparkles, Trophy, Code, Clock } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#d0e3ff] via-[#e8d8ff] to-[#ffe3ec] p-4" style={{
      backgroundSize: '200% 200%',
      animation: 'gradient 12s ease infinite'
    }}>
      <Card className="w-full max-w-2xl transform transition-all duration-500 hover:scale-[1.02] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-white/30 backdrop-blur-lg bg-white/40 rounded-3xl overflow-hidden relative">
        {/* Animated background elements */}
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-violet-400/20 rounded-full blur-xl" style={{
          animation: 'float 8s ease-in-out infinite'
        }}></div>
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-pink-400/20 rounded-full blur-xl" style={{
          animation: 'float 8s ease-in-out 2s infinite'
        }}></div>
        
        <CardHeader className="flex items-center justify-center space-y-6 py-12 px-6 relative z-10">
          <div className="relative">
            <Sparkles className="text-violet-600 h-14 w-14 animate-pulse drop-shadow-lg" />
            <div className="absolute inset-0 rounded-full bg-violet-500/20 animate-ping opacity-0"></div>
          </div>
          <CardTitle className="text-5xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-pink-600 drop-shadow-sm leading-tight">
            Welcome to the <br/> Contest Platform 🏆
          </CardTitle>
        </CardHeader>
        
        <CardContent className="text-center pb-12 px-8 relative z-10">
          <p className="text-2xl font-medium text-gray-800 mb-6">
            Code. Compete. <span className="text-violet-600 font-bold">Conquer.</span>
          </p>
          
          <div className="grid grid-cols-3 gap-6 mb-8">
            <div className="flex flex-col items-center">
              <div className="p-4 bg-violet-100/50 rounded-full mb-2">
                <Trophy className="h-8 w-8 text-violet-600" />
              </div>
              <p className="font-medium text-gray-700">Win Prizes</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="p-4 bg-blue-100/50 rounded-full mb-2">
                <Code className="h-8 w-8 text-blue-600" />
              </div>
              <p className="font-medium text-gray-700">Sharpen Skills</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="p-4 bg-pink-100/50 rounded-full mb-2">
                <Clock className="h-8 w-8 text-pink-600" />
              </div>
              <p className="font-medium text-gray-700">Timed Challenges</p>
            </div>
          </div>
          
          <button className="px-8 py-3 bg-gradient-to-r from-violet-600 to-pink-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2">
            Join Now →
          </button>
        </CardContent>
      </Card>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
}