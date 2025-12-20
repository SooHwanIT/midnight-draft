import React from 'react';

export default function SubjectList({ subjects, onSelect }) {
  return (
    <div className="space-y-2">
      {subjects.map(sub => (
        <button 
          key={sub.id}
          onClick={() => onSelect(sub)}
          className="w-full flex items-center gap-3 p-3 rounded-lg bg-zinc-900/40 hover:bg-zinc-800 border border-zinc-800/50 hover:border-zinc-700 transition-all group"
        >
          <div className={`w-1.5 h-8 rounded-full bg-gradient-to-b ${sub.color}`}></div>
          <div className="text-left">
            <div className="text-sm font-medium text-zinc-200 group-hover:text-white">{sub.name}</div>
            <div className="text-xs text-zinc-500">{sub.professor}</div>
          </div>
        </button>
      ))}
    </div>
  );
}