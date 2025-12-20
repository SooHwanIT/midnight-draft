import React, { useState } from 'react';
import { Save } from 'lucide-react';

export default function QuickMemoWidget() {
  const [text, setText] = useState('');

  return (
    <div className="w-full h-full bg-yellow-100/90 p-4 flex flex-col rounded-xl shadow-lg">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-bold text-yellow-800">Quick Memo</span>
        <Save size={14} className="text-yellow-800 cursor-pointer" />
      </div>
      <textarea 
        className="flex-1 bg-transparent resize-none outline-none text-zinc-800 text-sm font-handwriting"
        placeholder="잊지 말아야 할 것들..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
}