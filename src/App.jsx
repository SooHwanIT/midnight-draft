import React, { useState, useEffect } from 'react';
import { 
  Home, BookOpen, Settings, PlayCircle, Clock, MapPin, 
  ChevronRight, Search, Plus, ArrowLeft
} from 'lucide-react';
import { semesterData, getCurrentClass } from './data';
import Timetable from './Timetable';

// --- Components ---

function Dashboard({ onSelectSubject }) {
  const [currentClassInfo, setCurrentClassInfo] = useState(getCurrentClass());

  useEffect(() => {
    const interval = setInterval(() => setCurrentClassInfo(getCurrentClass()), 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-1 overflow-y-auto p-5 custom-scrollbar space-y-6">
      {/* 1. Status Card */}
      <section>
        {currentClassInfo ? (
          <div 
            onClick={() => onSelectSubject(currentClassInfo.subject)}
            className={`
              w-full p-5 rounded-xl border flex items-center justify-between cursor-pointer
              bg-gradient-to-r ${currentClassInfo.subject.color} relative overflow-hidden group
            `}
          >
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
            <div className="relative z-10 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center animate-pulse">
                <PlayCircle size={24} className="text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="bg-black/40 text-white px-1.5 py-0.5 rounded text-[10px] font-bold uppercase">
                    {currentClassInfo.status === 'ONGOING' ? 'LIVE' : 'SOON'}
                  </span>
                  <span className="text-white/90 text-xs font-medium">
                    {currentClassInfo.status === 'ONGOING' 
                      ? `${currentClassInfo.timeLeft}분 남음` 
                      : `${currentClassInfo.timeUntil}분 후 시작`}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">{currentClassInfo.subject.name}</h3>
                <p className="text-white/70 text-xs">{currentClassInfo.subject.room}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 text-center text-zinc-500 text-sm">
            현재 예정된 수업이 없습니다 ☕
          </div>
        )}
      </section>

      {/* 2. Timetable & List */}
      <section className="grid grid-cols-1 gap-4">
        <div>
           <h3 className="text-sm font-semibold text-zinc-400 mb-2 flex items-center gap-2">
             <BookOpen size={14}/> 주간 시간표
           </h3>
           <Timetable onSelectSubject={onSelectSubject} />
        </div>
      </section>

      {/* 3. Subject List */}
      <section>
        <h3 className="text-sm font-semibold text-zinc-400 mb-2">과목 목록</h3>
        <div className="space-y-2">
          {semesterData.subjects.map(sub => (
            <button 
             key={sub.id}
             onClick={() => onSelectSubject(sub)}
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
      </section>
    </div>
  );
}

function SubjectView({ subject, onBack }) {
  const [selectedNote, setSelectedNote] = useState(subject.notes[0] || null);

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="h-12 border-b border-zinc-800 flex items-center px-4 gap-2 bg-zinc-900/20 shrink-0">
        <button onClick={onBack} className="p-1 hover:bg-zinc-800 rounded text-zinc-400 hover:text-white">
          <ArrowLeft size={18} />
        </button>
        <span className="font-bold text-zinc-200 truncate">{subject.name}</span>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Note List (Left) */}
        <div className="w-48 border-r border-zinc-800 flex flex-col bg-zinc-900/10">
          <div className="p-2">
            <button className="w-full flex items-center justify-center gap-1 bg-indigo-600 hover:bg-indigo-500 text-white py-1.5 rounded text-xs font-medium">
              <Plus size={14}/> 새 노트
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
            {subject.notes.length > 0 ? subject.notes.map(note => (
              <button
                key={note.id}
                onClick={() => setSelectedNote(note)}
                className={`w-full text-left p-2 rounded transition-all border ${
                  selectedNote?.id === note.id ? 'bg-zinc-800 border-zinc-700 text-white' : 'border-transparent text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <div className="text-[10px] text-indigo-400 mb-0.5">Week {note.week}</div>
                <div className="text-xs truncate">{note.title}</div>
              </button>
            )) : (
              <div className="text-center text-zinc-600 text-xs py-4">노트 없음</div>
            )}
          </div>
        </div>

        {/* Editor (Right) */}
        <div className="flex-1 bg-zinc-950/30 flex flex-col">
          {selectedNote ? (
            <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
              <input 
                className="w-full bg-transparent text-2xl font-bold text-white outline-none mb-4 placeholder:text-zinc-700"
                value={selectedNote.title}
                readOnly
              />
              <textarea 
                className="w-full h-full bg-transparent text-sm text-zinc-300 outline-none resize-none leading-relaxed"
                value={selectedNote.content}
                readOnly
              />
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-zinc-600 text-sm">
              노트를 선택하세요
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// --- Main Layout ---

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [activeSubject, setActiveSubject] = useState(null);

  const handleSelectSubject = (subject) => {
    setActiveSubject(subject);
    setCurrentView('subject');
  };

  return (
    <div className="flex flex-col h-full w-full text-zinc-100 font-sans">
      
      {/* ★ Window Drag Handle (Widget Header) */}
      <header 
        className="h-8 shrink-0 flex items-center justify-between px-3 select-none bg-zinc-900/40 border-b border-white/5"
        style={{ WebkitAppRegion: 'drag' }} // 드래그 영역
      >
        <div className="flex items-center gap-2">
           <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
           <span className="text-[10px] font-bold tracking-wider text-zinc-500">MIDNIGHT DRAFT</span>
        </div>
        <div style={{ WebkitAppRegion: 'no-drag' }} className="flex gap-2">
           {/* 창 컨트롤 버튼 등을 여기에 추가 가능 */}
           <div className="w-2 h-2 rounded-full bg-zinc-700 hover:bg-red-500 cursor-pointer"></div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden">
        
        {/* Global Nav (Icon Bar) */}
        <nav className="w-12 bg-zinc-900/30 border-r border-white/5 flex flex-col items-center py-4 gap-4 shrink-0">
          <button 
            onClick={() => setCurrentView('dashboard')}
            className={`p-2 rounded-lg transition-all ${currentView === 'dashboard' ? 'text-indigo-400 bg-indigo-500/10' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <Home size={20} />
          </button>
          <button className="p-2 rounded-lg text-zinc-500 hover:text-zinc-300"><BookOpen size={20} /></button>
          <div className="flex-1"></div>
          <button className="p-2 rounded-lg text-zinc-500 hover:text-zinc-300"><Settings size={20} /></button>
        </nav>

        {/* View Switcher */}
        {currentView === 'dashboard' ? (
          <Dashboard onSelectSubject={handleSelectSubject} />
        ) : (
          <SubjectView subject={activeSubject} onBack={() => setCurrentView('dashboard')} />
        )}

      </main>
    </div>
  );
}

export default App;