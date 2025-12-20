import React, { useState } from 'react';
import { ChevronLeft, Plus, FileText, Calendar } from 'lucide-react';
import { semesterData } from '../data/mockData';

export default function NoteWidget() {
  const [view, setView] = useState('list'); // 'list' | 'detail' | 'write'
  const [activeNote, setActiveNote] = useState(null);

  // 노트 클릭 시 상세 보기
  const handleNoteClick = (note) => {
    setActiveNote(note);
    setView('detail');
  };

  const handleBack = () => {
    setView('list');
    setActiveNote(null);
  };

  return (
    <div className="w-full h-full rounded-xl bg-zinc-900/90 border border-zinc-800 flex flex-col text-zinc-100 overflow-hidden">
      
      {/* === HEADER === */}
      <div className="h-10 px-3 flex items-center justify-between bg-zinc-800/40 border-b border-zinc-700 shrink-0">
        {view === 'list' ? (
          <>
            <div className="flex items-center gap-2">
              <FileText size={16} className="text-indigo-400" />
              <span className="font-bold text-sm">Class Notes</span>
            </div>
            <button 
              onClick={() => setView('write')}
              className="p-1 hover:bg-zinc-700 rounded text-zinc-400 hover:text-white transition-colors"
            >
              <Plus size={16} />
            </button>
          </>
        ) : (
          <div className="flex items-center gap-2 w-full">
            <button onClick={handleBack} className="p-1 -ml-1 hover:bg-zinc-700 rounded text-zinc-400 hover:text-white">
              <ChevronLeft size={18} />
            </button>
            <span className="font-medium text-sm truncate flex-1">
              {view === 'detail' ? activeNote.title : '새 노트 작성'}
            </span>
          </div>
        )}
      </div>

      {/* === CONTENT === */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
        
        {/* 1. LIST VIEW */}
        {view === 'list' && (
          <div className="space-y-2">
            {semesterData.notes.map(note => (
              <button
                key={note.id}
                onClick={() => handleNoteClick(note)}
                className="w-full text-left p-3 rounded-lg bg-zinc-800/30 hover:bg-zinc-800 border border-zinc-700/50 hover:border-zinc-600 transition-all group"
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-medium">
                    {note.subject}
                  </span>
                  <span className="text-[10px] text-zinc-500 flex items-center gap-1">
                    <Calendar size={10} /> {note.date}
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-zinc-200 group-hover:text-white truncate">
                  {note.title}
                </h4>
                <p className="text-xs text-zinc-500 line-clamp-1 mt-0.5">
                  {note.content}
                </p>
              </button>
            ))}
          </div>
        )}

        {/* 2. DETAIL VIEW */}
        {view === 'detail' && activeNote && (
          <div className="h-full flex flex-col p-1">
            <div className="mb-4">
              <span className="text-xs text-indigo-400 font-medium">{activeNote.subject}</span>
              <h2 className="text-xl font-bold text-white leading-tight mt-1">{activeNote.title}</h2>
              <p className="text-[10px] text-zinc-500 mt-1">{activeNote.date} 작성됨</p>
            </div>
            <div className="flex-1 text-sm text-zinc-300 leading-relaxed whitespace-pre-wrap">
              {activeNote.content}
            </div>
          </div>
        )}

        {/* 3. WRITE VIEW (Placeholder) */}
        {view === 'write' && (
          <div className="h-full flex flex-col gap-3">
            <input 
              className="bg-transparent border-b border-zinc-700 py-2 text-lg font-bold placeholder:text-zinc-600 outline-none"
              placeholder="제목 입력"
            />
            <textarea 
              className="flex-1 bg-zinc-800/20 rounded p-2 text-sm resize-none outline-none placeholder:text-zinc-600"
              placeholder="내용을 입력하세요..."
            />
            <button 
              onClick={handleBack}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded font-medium text-sm transition-colors"
            >
              저장하기
            </button>
          </div>
        )}

      </div>
    </div>
  );
}