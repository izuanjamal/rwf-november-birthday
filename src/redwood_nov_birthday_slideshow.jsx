import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { PartyPopper, Sparkles, Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

/**
 * Staff birthday slideshow component for Redwood Furniture
 * Displays a rotating slideshow of staff members with November birthdays
 * Features automatic rotation, manual controls, and celebration effects
 */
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
  // State for tracking current staff member index
  const [index, setIndex] = useState(0);
  
  // State for controlling autoplay
  const [isPlaying, setIsPlaying] = useState(true);
  
  // Ref for measuring title width for responsive design
  const titleRef = useRef(null);
  const [titleWidth, setTitleWidth] = useState(0);
  
  // State for window dimensions to size confetti correctly
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  // Effect to measure title width for responsive card sizing
  useEffect(() => {
    if (titleRef.current) {
      setTitleWidth(titleRef.current.offsetWidth);
    }
  }, []);

  // Effect to handle window resize for confetti
  useEffect(() => {
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Effect to handle automatic slideshow rotation
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % staffList.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  // Navigation handlers
  const handleNext = () => setIndex((prev) => (prev + 1) % staffList.length);
  const handlePrev = () => setIndex((prev) => (prev - 1 + staffList.length) % staffList.length);

  // Helper to compute a local staff photo path from the staff name.
  // Assumes photos are served from the public `/staff/` folder with filenames like `first-last.jpg`.
  // Falls back to `/logo.png` at runtime if the image isn't found (handled in onError).
  const getPhotoForName = (name) => {
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    return `/staff/${slug}.jpg`;
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-start text-white overflow-hidden p-6">
      {/* Celebration confetti effect */}
      <Confetti
        width={windowSize.width}
        height={windowSize.height}
        numberOfPieces={100}  // Reduced by 50%
        recycle={true}
        gravity={0.25}
        tweenDuration={8000}
      />

      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('/bg.png')" }}
      />

      {/* Gradient overlay for visual enhancement */}
      <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-700/70 via-purple-600/60 to-yellow-400/60" />

  <div className="relative z-10 flex flex-col items-center justify-between mt-16 flex-1">
        {/* Company logo with animation */}
        <motion.img
          src="/logo.png"
          alt="Redwood Logo"
          className="w-80 max-w-full mb-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.6)]"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        />

        {/* Main title with animation */}
        <motion.h1
          ref={titleRef}
          className="text-5xl md:text-6xl font-extrabold mb-4 text-center drop-shadow-[0_0_25px_rgba(255,255,255,0.8)]"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1.05, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          ✨ Happy Birthday November Stars! ✨
        </motion.h1>

        {/* Subtitle with animation */}
        <motion.p
          className="text-lg md:text-2xl mb-6 text-center max-w-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Let's celebrate our shining Redwood team members born in November! 🌟
        </motion.p>

        {/* Staff card display area */}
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
                  <div className="mx-auto w-24 h-24 rounded-full bg-white/10 flex items-center justify-center mb-5 shadow-inner overflow-hidden">
                    <img
                      src={getPhotoForName(staffList[index].name)}
                      alt={`${staffList[index].name} photo`}
                      className="w-full h-full object-cover rounded-full"
                      onError={(e) => {
                        // Fallback to logo if staff photo not found
                        // Use currentTarget to avoid readonly issues in some setups
                        // eslint-disable-next-line no-param-reassign
                        e.currentTarget.src = '/logo.png';
                      }}
                    />
                  </div>
                  <h3
                    className="font-semibold text-white tracking-wide"
                    style={{ fontSize: `${Math.round(Math.max(22, 40 - staffList[index].name.length * 0.3) * 1.5)}px` }}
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

        {/* Navigation controls */}
        <div className="flex items-center justify-center gap-6 mt-6 z-20">
          <button
            onClick={handlePrev}
            className="p-3 rounded-full bg-white/10 hover:bg-white/30 transition border border-white/40 hover:scale-110 duration-200"
            aria-label="Previous staff member"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-3 rounded-full bg-white/10 hover:bg-white/30 transition border border-white/40 hover:scale-110 duration-200"
            aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
          >
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
          </button>
          <button
            onClick={handleNext}
            className="p-3 rounded-full bg-white/10 hover:bg-white/30 transition border border-white/40 hover:scale-110 duration-200"
            aria-label="Next staff member"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Celebration message */}
        <motion.div
          className="mt-12 flex items-center gap-3 text-lg md:text-xl z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <PartyPopper className="text-yellow-300 animate-bounce" />
          <span className="font-medium">Let's make it an unforgettable celebration! 🎂💫</span>
        </motion.div>

        {/* Footer */}
        <footer className="mt-12 text-sm md:text-base text-white/70 text-center z-20">
          © {new Date().getFullYear()} Redwood Furniture Sdn. Bhd. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
