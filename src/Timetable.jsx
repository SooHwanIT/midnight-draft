import React from 'react';
import { semesterData } from './data';

const days = ['월', '화', '수', '목', '금'];
const times = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

const Timetable = ({ onSelectSubject }) => {
  const getGridStyle = (day, start, end) => {
    const startHour = parseInt(start.split(':')[0]);
    const startMin = parseInt(start.split(':')[1]);
    const endHour = parseInt(end.split(':')[0]);
    const endMin = parseInt(end.split(':')[1]);

    // Grid Row 계산: (시작시간 - 9) * 2 + 2
    // 30분 단위 처리를 위해 *2
    const startRow = (startHour - 9) * 2 + 2 + (startMin >= 30 ? 1 : 0);
    const endRow = (endHour - 9) * 2 + 2 + (endMin >= 30 ? 1 : 0);
    const colIndex = day; 

    return {
      gridColumnStart: colIndex + 1,
      gridRowStart: startRow,
      gridRowEnd: endRow,
    };
  };

  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden p-2">
      <div className="grid grid-cols-6 gap-1 text-[10px] text-center">
        
        <div className="p-1"></div>
        {days.map(d => (
          <div key={d} className="text-zinc-500 py-1">{d}</div>
        ))}

        <div className="col-span-6 grid grid-cols-6 grid-rows-[repeat(20,minmax(20px,auto))] gap-x-1 relative h-[400px] overflow-y-auto custom-scrollbar">
          
          {/* 시간축 */}
          {times.map((t, i) => (
             <React.Fragment key={t}>
                <div className="text-right pr-2 text-zinc-600 font-mono -mt-1.5 row-span-2 text-[10px]" style={{ gridRowStart: i*2 + 1 }}>
                    {t}
                </div>
                <div className="col-span-5 border-t border-zinc-800/30 w-full absolute left-[16.6%] h-px" style={{ top: `${i * 40}px` }}></div>
             </React.Fragment>
          ))}

          {/* 수업 블록 */}
          {semesterData.subjects.map(subject => (
            subject.schedule.map((time, idx) => (
              <button
                key={`${subject.id}-${idx}`}
                onClick={() => onSelectSubject(subject)}
                style={getGridStyle(time.day, time.start, time.end)}
                className={`
                  ${subject.bg} ${subject.border} border
                  rounded flex flex-col justify-center items-center text-center
                  hover:brightness-125 transition-all cursor-pointer z-10 p-0.5
                `}
              >
                <span className="font-bold text-white leading-tight block truncate w-full">{subject.name}</span>
                <span className="text-white/60 truncate w-full">{subject.room}</span>
              </button>
            ))
          ))}
        </div>
      </div>
    </div>
  );
};

export default Timetable;