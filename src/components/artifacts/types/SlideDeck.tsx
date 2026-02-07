"use client"

import React from 'react';

export default function SlideDeck({ data }: { data?: unknown }) {
  // Use data if needed
  console.log(data);
  return (
    <div className="flex flex-col items-center p-8 bg-muted/20 h-full overflow-y-auto gap-8">
      {[1, 2, 3].map((i) => (
        <div key={i} className="aspect-video w-full bg-white shadow-xl rounded-lg p-8 flex flex-col relative max-w-2xl">
          <div className="absolute top-4 right-4 text-slate-300 font-bold text-4xl opacity-20">
            {i}
          </div>
          <div className="border-b-2 border-primary pb-4 mb-6">
            <h2 className="text-2xl font-bold text-slate-800">Slide Title {i}</h2>
            <p className="text-slate-500">Subtitle or key insight goes here</p>
          </div>
          <div className="flex-1 flex items-center justify-center bg-slate-50 rounded text-slate-400">
            [Content Placeholder]
          </div>
          <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between text-xs text-slate-400">
            <span>WavesAI Presentation</span>
            <span>Confidential</span>
          </div>
        </div>
      ))}
    </div>
  );
}