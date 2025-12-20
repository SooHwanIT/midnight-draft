import React, { useState } from 'react';
import { ArrowLeft, Plus } from 'lucide-react';

export default function SubjectView({ subject, onBack }) {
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
      
      {/* Body: Note List & Editor (생략된 부분은 원본과 동일하게 구성) */}
      <div className="flex-1 flex overflow-hidden">
         <div className="w-48 border-r border-zinc-800 bg-zinc-900/10 p-2">
            {/* 노트 리스트 렌더링 */}
            <div className="text-zinc-500 text-xs">노트 목록...</div>
         </div>
         <div className="flex-1 bg-zinc-950/30 p-4">
            {/* 에디터 영역 */}
            <h2 className="text-white">{selectedNote ? selectedNote.title : '노트 선택'}</h2>
         </div>
      </div>
    </div>
  );
}