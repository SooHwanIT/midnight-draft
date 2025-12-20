import React, { useState, useEffect } from 'react';
import { Home, BookOpen, Settings } from 'lucide-react';
import StatusCard from '../components/StatusCard';
import SubjectList from '../components/SubjectList';
import SubjectView from '../components/SubjectView';
import Timetable from '../components/Timetable'; // 파일 생성했다고 가정
import { semesterData, getCurrentClass } from '../data/mockData';

export default function WidgetPage() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [activeSubject, setActiveSubject] = useState(null);
  const [currentClassInfo, setCurrentClassInfo] = useState(getCurrentClass());

  useEffect(() => {
    const interval = setInterval(() => setCurrentClassInfo(getCurrentClass()), 60000);
    return () => clearInterval(interval);
  }, []);

  const handleSelectSubject = (subject) => {
    setActiveSubject(subject);
    setCurrentView('subject');
  };

  return (
    <div className="flex flex-col h-screen w-full text-zinc-100 font-sans overflow-hidden">
      {/* Header (Drag Handle) */}
      <header className="h-8 shrink-0 flex items-center justify-between px-3 select-none bg-zinc-900/40 border-b border-white/5" style={{ WebkitAppRegion: 'drag' }}>
        <div className="flex items-center gap-2">
           <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
           <span className="text-[10px] font-bold tracking-wider text-zinc-500">MIDNIGHT DRAFT</span>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Nav Bar */}
        <nav className="w-12 bg-zinc-900/30 border-r border-white/5 flex flex-col items-center py-4 gap-4 shrink-0">
          <button onClick={() => setCurrentView('dashboard')} className={`p-2 rounded-lg transition-all ${currentView === 'dashboard' ? 'text-indigo-400 bg-indigo-500/10' : 'text-zinc-500 hover:text-zinc-300'}`}>
            <Home size={20} />
          </button>
          <button className="p-2 rounded-lg text-zinc-500 hover:text-zinc-300"><BookOpen size={20} /></button>
          <div className="flex-1"></div>
          {/* 설정 버튼 클릭 시 Electron으로 메시지를 보내거나 할 수 있음 */}
          <button className="p-2 rounded-lg text-zinc-500 hover:text-zinc-300"><Settings size={20} /></button>
        </nav>

        {/* Content Area */}
        {currentView === 'dashboard' ? (
          <div className="flex-1 overflow-y-auto p-5 custom-scrollbar space-y-6">
            <section>
              <StatusCard classInfo={currentClassInfo} onClick={handleSelectSubject} />
            </section>
            <section>
              <h3 className="text-sm font-semibold text-zinc-400 mb-2">과목 목록</h3>
              <SubjectList subjects={semesterData.subjects} onSelect={handleSelectSubject} />
            </section>
          </div>
        ) : (
          <SubjectView subject={activeSubject} onBack={() => setCurrentView('dashboard')} />
        )}

        <section className="grid grid-cols-1 gap-4">
            <div>
                <h3 className="text-sm font-semibold text-zinc-400 mb-2 flex items-center gap-2">
                    <BookOpen size={14}/> 주간 시간표
                </h3>
                {/* 컴포넌트 사용 */}
                <Timetable onSelectSubject={handleSelectSubject} />
            </div>
        </section>
      </main>
    </div>
  );
}