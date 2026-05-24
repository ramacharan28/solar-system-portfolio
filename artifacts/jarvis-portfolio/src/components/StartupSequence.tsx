import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function StartupSequence({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [jarvisText, setJarvisText] = useState("");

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
    "Hello User...",
    "Initializing portfolio operating system...",
    "I am J.A.R.V.I.S.",
    "Authenticating operator Rama Charan.",
    "Portfolio systems are now online.",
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

    let currentMsg = 0;
    const msgInterval = setInterval(() => {
      if (currentMsg < jarvisMessages.length) {
        setJarvisText(jarvisMessages[currentMsg]);
        currentMsg++;
      } else {
        clearInterval(msgInterval);
        setTimeout(onComplete, 1000);
      }
    }, 1500);

    return () => clearInterval(msgInterval);
  }, [step, onComplete]);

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
          className="w-32 h-32 rounded-full border-4 border-cyan-400 shadow-[0_0_50px_#00d4ff] flex items-center justify-center mb-12"
        >
          <div className="w-16 h-16 bg-cyan-400 rounded-full shadow-[0_0_30px_#ffffff] animate-pulse" />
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
        <AnimatePresence mode="wait">
          {jarvisText && (
            <motion.div
              key={jarvisText}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-xl md:text-3xl text-center font-display glow-text text-white mt-8 tracking-widest"
            >
              {jarvisText}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="scanlines" />
    </div>
  );
}
