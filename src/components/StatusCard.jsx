import React from 'react';
import { PlayCircle } from 'lucide-react';

export default function StatusCard({ classInfo, onClick }) {
  if (!classInfo) return (
    <div className="w-full p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 text-center text-zinc-500 text-sm">
      현재 예정된 수업이 없습니다 ☕
    </div>
  );

  return (
    <div 
      onClick={() => onClick(classInfo.subject)}
      className={`w-full p-5 rounded-xl border flex items-center justify-between cursor-pointer bg-gradient-to-r ${classInfo.subject.color} relative overflow-hidden group`}
    >
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
      <div className="relative z-10 flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center animate-pulse">
          <PlayCircle size={24} className="text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <span className="bg-black/40 text-white px-1.5 py-0.5 rounded text-[10px] font-bold uppercase">
              {classInfo.status === 'ONGOING' ? 'LIVE' : 'SOON'}
            </span>
            <span className="text-white/90 text-xs font-medium">
              {classInfo.status === 'ONGOING' ? `${classInfo.timeLeft}분 남음` : `${classInfo.timeUntil}분 후 시작`}
            </span>
          </div>
          <h3 className="text-xl font-bold text-white">{classInfo.subject.name}</h3>
          <p className="text-white/70 text-xs">{classInfo.subject.room}</p>
        </div>
      </div>
    </div>
  );
}