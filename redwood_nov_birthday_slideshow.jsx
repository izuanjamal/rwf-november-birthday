import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { PartyPopper, Cake, Sparkles, Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const staffList = [
  { name: 'Khairul Amin Bin Azhar', date: '6 Nov' },
  { name: 'Lim Weng Chin', date: '9 Nov' },
  { name: 'Nurezzyani Binti Md Haris', date: '15 Nov' },
  { name: 'Reyescila Dickson', date: '15 Nov' },
  { name: 'Muhammad Aiman Najmi Bin Muhamad Sidek', date: '18 Nov' },
  { name: 'Tong Yu Wen', date: '19 Nov' },
  { name: 'Mohd Farouk Bin Mohamad Kasim', date: '24 Nov' },
  { name: 'Sia Boon Sin', date: '29 Nov' },
];

export default function RedwoodNovemberBirthday() {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const titleRef = useRef(null);
  const [titleWidth, setTitleWidth] = useState(0);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (titleRef.current) {
      setTitleWidth(titleRef.current.offsetWidth);
    }
  }, []);

  useEffect(() => {
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % staffList.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleNext = () => setIndex((prev) => (prev + 1) % staffList.length);
  const handlePrev = () => setIndex((prev) => (prev - 1 + staffList.length) % staffList.length);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-start text-white overflow-hidden p-6">
      <Confetti
        width={windowSize.width}
        height={windowSize.height}
        numberOfPieces={200}  // Reduced by 50%
        recycle={true}
        gravity={0.25}
        tweenDuration={8000}
      />

      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('https://redwood.com.sg/wp-content/uploads/2023/11/factory-photo-1.jpg')" }}
      />

      <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-700/70 via-purple-600/60 to-yellow-400/60 animate-[pulse_4s_infinite]" />

      <div className="relative z-10 flex flex-col items-center justify-start mt-16">
        <motion.img
          src="https://redwood.com.sg/wp-content/uploads/2023/11/logo.png"
          alt="Redwood Logo"
          className="w-80 max-w-full mb-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.6)]"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        />

        <motion.h1
          ref={titleRef}
          className="text-5xl md:text-6xl font-extrabold mb-4 text-center drop-shadow-[0_0_25px_rgba(255,255,255,0.8)]"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1.05, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          ✨ Happy Birthday November Stars! ✨
        </motion.h1>

        <motion.p
          className="text-lg md:text-2xl mb-6 text-center max-w-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Let’s celebrate our shining Redwood team members born in November! 🌟
        </motion.p>

        <div className="relative flex items-center justify-center mt-6" style={{ width: titleWidth || 'auto', minHeight: '18rem' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={staffList[index].name}
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1.05, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.7, rotate: 10 }}
              transition={{ duration: 0.8, type: 'spring', stiffness: 180, damping: 18 }}
              className="absolute w-full flex justify-center"
            >
              <Card className="bg-white/15 border border-white/20 backdrop-blur-2xl shadow-[0_0_40px_rgba(255,255,255,0.25)] rounded-3xl text-center py-10 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent animate-[spin_10s_linear_infinite]" />
                <CardContent className="relative z-10 px-8">
                  <div className="mx-auto w-24 h-24 rounded-full bg-white/10 flex items-center justify-center mb-5 shadow-inner animate-[bounce_2s_infinite]">
                    <Cake className="w-12 h-12 text-yellow-300 animate-pulse" />
                  </div>
                  <h3
                    className="font-semibold text-white tracking-wide"
                    style={{ fontSize: `${Math.max(22, 40 - staffList[index].name.length * 0.3)}px` }}
                  >
                    {staffList[index].name}
                  </h3>
                  <p className="text-lg text-yellow-200 mt-3 font-medium">{staffList[index].date}</p>
                  <Sparkles className="mt-4 text-pink-200 animate-spin-slow" />
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-6 mt-6 z-20">
          <button
            onClick={handlePrev}
            className="p-3 rounded-full bg-white/10 hover:bg-white/30 transition border border-white/40 hover:scale-110 duration-200"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-3 rounded-full bg-white/10 hover:bg-white/30 transition border border-white/40 hover:scale-110 duration-200"
          >
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
          </button>
          <button
            onClick={handleNext}
            className="p-3 rounded-full bg-white/10 hover:bg-white/30 transition border border-white/40 hover:scale-110 duration-200"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <motion.div
          className="mt-12 flex items-center gap-3 text-lg md:text-xl z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <PartyPopper className="text-yellow-300 animate-bounce" />
          <span className="font-medium">Let’s make it an unforgettable celebration! 🎂💫</span>
        </motion.div>

        {/* Footer */}
        <footer className="mt-12 text-sm md:text-base text-white/70 text-center z-20">
          © {new Date().getFullYear()} Redwood Furniture Sdn. Bhd. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
