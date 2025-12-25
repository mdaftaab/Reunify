
import React, { useEffect, useState } from 'react';

const messages = [
  "Fetching memories...",
  "Blending timelines...",
  "Bridging the years...",
  "Applying soft lighting...",
  "Finalizing your reunion...",
];

export const ProcessingOverlay: React.FC = () => {
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIdx((prev) => (prev + 1) % messages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-white/90 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
      <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-6"></div>
      <h2 className="text-2xl font-bold text-slate-800 animate-pulse">{messages[msgIdx]}</h2>
      <p className="text-slate-500 mt-2">Our AI is recreating a moment that never was...</p>
    </div>
  );
};
