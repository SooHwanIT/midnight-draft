import React from 'react';
import { semesterData } from '../data/mockData';

const DAYS = ['월', '화', '수', '목', '금'];
const START_HOUR = 9; // 09:00 시작
const END_HOUR = 18;  // 18:00 종료
const TOTAL_HOURS = END_HOUR - START_HOUR;

export default function Timetable({ onSelectSubject }) {
  // 시간 문자열(10:00)을 시작 시간(9) 기준의 오프셋(비율)으로 변환
  const getPositionStyles = (time) => {
    const startH = parseInt(time.start.split(':')[0]);
    const startM = parseInt(time.start.split(':')[1]) || 0;
    const endH = parseInt(time.end.split(':')[0]);
    const endM = parseInt(time.end.split(':')[1]) || 0;

    const startOffset = (startH - START_HOUR) + (startM / 60);
    const duration = (endH - startH) + ((endM - startM) / 60);

    return {
      top: `${(startOffset / TOTAL_HOURS) * 100}%`,
      height: `${(duration / TOTAL_HOURS) * 100}%`,
    };
  };

  return (
    <div className="w-full bg-zinc-900/40 border border-zinc-800 rounded-xl overflow-hidden flex flex-col h-64">
      {/* 1. 요일 헤더 */}
      <div className="grid grid-cols-5 border-b border-zinc-800 bg-white/5">
        {DAYS.map((day, idx) => (
          <div key={day} className="py-2 text-center text-[10px] font-bold text-zinc-500">
            {day}
          </div>
        ))}
      </div>

      {/* 2. 시간표 그리드 영역 */}
      <div className="flex-1 relative bg-zinc-900/20">
        {/* 배경 격자선 (시간 구분선) */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
          {Array.from({ length: TOTAL_HOURS }).map((_, i) => (
            <div key={i} className="border-t border-zinc-500 w-full flex-1"></div>
          ))}
        </div>

        {/* 요일별 컬럼 (5개) */}
        <div className="absolute inset-0 grid grid-cols-5 h-full">
          {DAYS.map((_, dayIdx) => (
            <div key={dayIdx} className="relative h-full border-r border-zinc-800/30 last:border-0">
              {/* 해당 요일(dayIdx + 1)에 있는 수업 필터링 및 배치 */}
              {semesterData.subjects
                .filter(sub => sub.time.day === dayIdx + 1)
                .map(sub => (
                  <button
                    key={sub.id}
                    onClick={() => onSelectSubject(sub)}
                    style={getPositionStyles(sub.time)}
                    className={`
                      absolute left-0.5 right-0.5 rounded-md p-1 flex flex-col justify-center items-center text-center
                      bg-gradient-to-b ${sub.color} bg-opacity-80 hover:brightness-110 hover:scale-105 transition-all z-10 border border-white/10 shadow-sm
                    `}
                  >
                    <div className="text-[9px] font-bold text-white leading-tight break-keep line-clamp-2">
                      {sub.name}
                    </div>
                    <div className="text-[8px] text-white/80 hidden group-hover:block">
                      {sub.room}
                    </div>
                  </button>
                ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}