"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Clock, Sparkles, Sun, Music, Trophy, Coffee } from 'lucide-react';

const AuruduInvitation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="h-screen w-full bg-[#800000] text-[#f1c40f] font-sans overflow-hidden relative flex items-center justify-center p-4">
      
      {/* Background Patterns (Traditional Liya-vela feel) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none border-[20px] border-[#f1c40f]/20 m-2 rounded-[40px]" />

      <AnimatePresence mode="wait">
        {!isOpen ? (
          /* 1. Entrance - Royal Red & Gold Feel */
          <motion.div 
            key="closed"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ scale: 2, opacity: 0, transition: { duration: 0.5 } }}
            onClick={() => setIsOpen(true)}
            className="z-10 w-full max-w-sm bg-[#900000] border-4 border-[#f1c40f] p-12 rounded-[50px] text-center shadow-[0_0_50px_rgba(241,196,15,0.2)] cursor-pointer"
          >
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="mb-6 flex justify-center text-[#f1c40f]"
            >
              <Sun size={100} strokeWidth={1.5} className="drop-shadow-[0_0_15px_rgba(241,196,15,0.5)]" />
            </motion.div>
            <h2 className="text-3xl font-black mb-2 tracking-tighter">බක් මහ උළෙල</h2>
            <p className="text-[#f1c40f]/80 text-xs font-bold uppercase tracking-[0.3em] mb-10">Royal Invitation 2026</p>
            <div className="py-4 px-8 bg-[#f1c40f] text-[#800000] rounded-2xl font-black text-sm shadow-lg animate-bounce">
              ආරාධනාව විවෘත කරන්න
            </div>
          </motion.div>
        ) : (
          /* 2. Main Invitation - Detailed View */
          <motion.div 
            key="open"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="z-10 w-full max-w-sm h-full max-h-[700px] flex flex-col justify-between bg-[#fffaf0] rounded-[40px] p-6 shadow-2xl border-t-[15px] border-[#f1c40f]"
          >
            {/* Header */}
            <div className="text-center">
              <h1 className="text-3xl font-black text-[#800000] mb-1">අසිරිමත් බක්මහ උළෙල</h1>
              <div className="flex justify-center gap-1 text-[#d35400] mb-4">
                <Sparkles size={14} fill="currentColor" />
                <Sparkles size={14} fill="currentColor" />
                <Sparkles size={14} fill="currentColor" />
              </div>
            </div>

            {/* Content Scrollable Area (Internal Scroll) */}
            <div className="flex-1 overflow-y-auto px-2 space-y-4 scrollbar-hide">
                <p className="text-center text-[#5d4037] text-[13px] leading-relaxed font-medium mb-4">
                    සූර්යයා මීන රාශියෙන් මේෂ රාශියට සංක්‍රමණය වීම නිමිත්තෙන් පවත්වනු ලබන මහා බක්මහ උළෙලට ඔබ සැමට ගෞරවයෙන් ඇරයුම් කරමු!
                </p>

                {/* Info Cards */}
                <div className="grid grid-cols-1 gap-2">
                    <div className="bg-white p-3 rounded-2xl border border-[#f1c40f]/30 flex items-center gap-3">
                        <Calendar className="text-[#800000]" size={18} />
                        <span className="text-sm font-bold text-[#5d4037]">2026 අප්‍රේල් 18 (සෙනසුරාදා)</span>
                    </div>
                    <div className="bg-white p-3 rounded-2xl border border-[#f1c40f]/30 flex items-center gap-3">
                        <Clock className="text-[#800000]" size={18} />
                        <span className="text-sm font-bold text-[#5d4037]">පෙරවරු 8:00 සිට දවස පුරා</span>
                    </div>
                    <div className="bg-white p-3 rounded-2xl border border-[#f1c40f]/30 flex items-center gap-3">
                        <MapPin className="text-[#800000]" size={18} />
                        <span className="text-sm font-bold text-[#5d4037]">නගර සභා ක්‍රීඩාංගණය, කුලියාපිටිය</span>
                    </div>
                </div>

                {/* Added Features Section */}
                <div className="pt-4 space-y-3">
                    <p className="text-[10px] font-black text-[#800000] uppercase tracking-widest border-b border-[#f1c40f] pb-1">විශේෂාංග:</p>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="flex items-center gap-2 text-[11px] text-[#5d4037] font-bold">
                            <Trophy size={14} className="text-[#d35400]" /> ජන ක්‍රීඩා
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-[#5d4037] font-bold">
                            <Music size={14} className="text-[#d35400]" /> සංගීත ප්‍රසංගය
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-[#5d4037] font-bold">
                            <Coffee size={14} className="text-[#d35400]" /> අවුරුදු කෑම මේසය
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-[#5d4037] font-bold">
                            <Sparkles size={14} className="text-[#d35400]" /> අවුරුදු කුමරා/කුමරිය
                        </div>
                    </div>
                </div>
            </div>

            {/* RSVP Button Area */}
            <div className="pt-4 space-y-3">
              <button 
                onClick={() => window.open('https://wa.me/your_number?text=අපි අවුරුදු උත්සවයට එනවා!')}
                className="w-full py-4 bg-[#800000] text-[#f1c40f] font-black rounded-2xl shadow-xl active:scale-95 transition-all uppercase text-sm tracking-widest"
              >
                පැමිණීම ස්ථිර කරන්න
              </button>
              <p className="text-[9px] text-center text-[#800000]/60 font-bold uppercase tracking-tighter">සංවිධානය: තරුණ එකමුතුව - කුලියාපිටිය</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AuruduInvitation;