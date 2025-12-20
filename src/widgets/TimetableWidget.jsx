import React from 'react';
import { semesterData } from '../data/mockData';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const START_HOUR = 9; // 시작 시간 (09:00)
const END_HOUR = 18;  // 종료 시간 (18:00)
const TOTAL_HOURS = END_HOUR - START_HOUR;

export default function TimetableWidget() {
  // 시간 문자열을 % 위치로 변환하는 함수
  const getPositionStyle = (start, end) => {
    const [startH, startM] = start.split(':').map(Number);
    const [endH, endM] = end.split(':').map(Number);

    const startTime = startH + startM / 60;
    const endTime = endH + endM / 60;

    const top = ((startTime - START_HOUR) / TOTAL_HOURS) * 100;
    const height = ((endTime - startTime) / TOTAL_HOURS) * 100;

    return { top: `${top}%`, height: `${height}%` };
  };

  return (
    <div className="w-full h-full bg-zinc-900/90 text-white flex flex-col  rounded-xl overflow-hidden select-none">
      {/* 1. Header (Days) */}
      <div className="h-8 flex bg-zinc-800/50 border-b border-zinc-700">
        <div className="w-8 border-r border-zinc-700/50"></div> {/* 시간축 여백 */}
        {DAYS.map(day => (
          <div key={day} className="flex-1 flex items-center justify-center text-[10px] font-bold text-zinc-400">
            {day}
          </div>
        ))}
      </div>

      {/* 2. Body (Grid) */}
      <div className="flex-1 relative overflow-y-auto custom-scrollbar">
        <div className="flex h-full min-h-[300px]"> {/* 최소 높이 지정 */}
          
          {/* 시간축 (Left Axis) */}
          <div className="w-8 flex flex-col justify-between border-r border-zinc-700/50 bg-zinc-900/50 text-[9px] text-zinc-500 font-mono py-1 items-center">
            {Array.from({ length: TOTAL_HOURS }).map((_, i) => (
              <div key={i} className="flex-1 flex items-start pt-1">
                {START_HOUR + i}
              </div>
            ))}
          </div>

          {/* 메인 그리드 */}
          <div className="flex-1 relative">
            {/* 배경 가로선 */}
            <div className="absolute inset-0 flex flex-col">
              {Array.from({ length: TOTAL_HOURS }).map((_, i) => (
                <div key={i} className="flex-1 border-b border-zinc-800/50 w-full"></div>
              ))}
            </div>

            {/* 요일별 세로 컬럼 */}
            <div className="absolute inset-0 flex">
              {DAYS.map((_, dayIndex) => (
                <div key={dayIndex} className="flex-1 relative border-r border-zinc-800/30 last:border-0">
                  {/* 해당 요일의 수업 렌더링 */}
                  {semesterData.subjects
                    .filter(sub => sub.time.day === dayIndex + 1)
                    .map(sub => (
                      <div
                        key={sub.id}
                        style={getPositionStyle(sub.time.start, sub.time.end)}
                        className={`
                          absolute inset-x-0.5 mx-0.5 rounded
                          bg-gradient-to-br ${sub.color} shadow-sm group
                          flex flex-col items-center justify-center text-center p-0.5
                          hover:z-10 hover:scale-105 hover:shadow-lg transition-all cursor-pointer
                        `}
                      >
                        <span className="text-[10px] font-bold text-white leading-tight line-clamp-2">
                          {sub.name}
                        </span>
                        <span className="text-[8px] text-white/80 hidden group-hover:block">
                          {sub.room}
                        </span>
                      </div>
                    ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}