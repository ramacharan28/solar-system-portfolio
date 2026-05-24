import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function StartupSequence({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [jarvisText, setJarvisText] = useState("");
  const [jarvisMsgIndex, setJarvisMsgIndex] = useState(0);

  const bootLogs = [
    "BOOTING AI CORE...",
    "CHECKING NEURAL SYSTEMS...",
    "INITIALIZING HUD INTERFACE...",
    "ESTABLISHING CONNECTION...",
    "CALIBRATING REACTOR CORE...",
    "ENCRYPTION VERIFIED...",
    "AUTHENTICATION SUCCESSFUL...",
    "AI CORE ONLINE..."
  ];

  const jarvisMessages = [
    "Hii there...",
    "How are you doing today?",
    "This is Rama Charan's portfolio.",
    "Initializing JARVIS portfolio system...",
    "How may I assist you today?"
  ];

  useEffect(() => {
    let currentLog = 0;
    const logInterval = setInterval(() => {
      if (currentLog < bootLogs.length) {
        setLogs(prev => [...prev, bootLogs[currentLog]]);
        currentLog++;
      } else {
        clearInterval(logInterval);
        setStep(1);
      }
    }, 200);

    return () => clearInterval(logInterval);
  }, []);

  useEffect(() => {
    if (step !== 1) return;

    if (jarvisMsgIndex >= jarvisMessages.length) {
      setTimeout(onComplete, 1000);
      return;
    }

    const message = jarvisMessages[jarvisMsgIndex];
    let charIndex = 0;
    
    // Typewriter effect
    setJarvisText("");
    const typeInterval = setInterval(() => {
      if (charIndex <= message.length) {
        setJarvisText(message.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => setJarvisMsgIndex(prev => prev + 1), 1000); // pause between messages
      }
    }, 40);

    return () => clearInterval(typeInterval);
  }, [step, jarvisMsgIndex, onComplete]);

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-center font-mono text-cyan-400 overflow-hidden">
      {/* Tiny blue particles & grid appear over time */}
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ duration: 2 }}
        className="absolute inset-0 hologram-grid" 
      />

      <div className="relative z-10 w-full max-w-3xl flex flex-col items-center justify-center p-8">
        
        {/* Reactor Core expansion */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: step === 0 ? 0.5 : 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="relative w-32 h-32 flex items-center justify-center mb-12"
        >
          {/* Multiple expanding rings */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: step === 0 ? 0.8 : 2, opacity: step === 0 ? 1 : 0 }}
            transition={{ duration: 1.5, ease: "easeOut", repeat: step === 0 ? 0 : Infinity }}
            className="absolute inset-0 rounded-full border border-cyan-400/50"
          />
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: step === 0 ? 0.9 : 1.5, opacity: step === 0 ? 1 : 0 }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.5, repeat: step === 0 ? 0 : Infinity }}
            className="absolute inset-0 rounded-full border border-cyan-300/30"
          />
          <div className="w-32 h-32 absolute rounded-full border-4 border-cyan-400 shadow-[0_0_50px_#00d4ff] z-10" />
          <div className="w-16 h-16 bg-cyan-400 rounded-full shadow-[0_0_30px_#ffffff] animate-pulse z-20" />
        </motion.div>

        {/* Boot Logs */}
        <div className="w-full text-left space-y-1 mb-8 text-sm md:text-base opacity-75">
          {logs.map((log, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-mono text-cyan-500"
            >
              &gt;_ {log}
            </motion.div>
          ))}
        </div>

        {/* Jarvis Voice */}
        <div className="h-16 flex items-center justify-center mt-8">
          <AnimatePresence mode="wait">
            {jarvisText && (
              <motion.div
                key="jarvis-voice"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xl md:text-3xl text-center font-display jarvis-text text-white tracking-widest"
              >
                {jarvisText}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="scanlines" />
    </div>
  );
}
