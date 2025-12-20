import React, { useState, useEffect } from 'react';
const { ipcRenderer } = window.require('electron');
// store 값 읽어오기 위해 ipc 사용하거나, 초기값을 react state로 관리

export default function ConfigPage() {
  // 실제로는 ipcRenderer.invoke 등으로 현재 상태를 받아와야 함.
  // 여기서는 간단히 로컬 state 예시
  const [widgets, setWidgets] = useState({
    timetable: true,
    note: false,
    quickmemo: false
  });
  const [isEditMode, setIsEditMode] = useState(false);

  const toggleWidget = (type) => {
    const newState = !widgets[type];
    setWidgets({ ...widgets, [type]: newState });
    // 메인 프로세스에 통신
    ipcRenderer.send('toggle-widget', { type, enabled: newState });
  };

  const handleEditMode = () => {
    const newMode = !isEditMode;
    setIsEditMode(newMode);
    ipcRenderer.send('set-edit-mode', newMode);
  };

  return (
    <div className="h-screen bg-zinc-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Midnight Draft 설정</h1>

      {/* 1. 위젯 관리 섹션 */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-zinc-400">표시할 위젯 선택</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['timetable', 'note', 'quickmemo'].map(type => (
            <div key={type} className="bg-zinc-800 p-4 rounded-xl border border-zinc-700 flex items-center justify-between">
              <span className="capitalize font-medium">{type}</span>
              <button 
                onClick={() => toggleWidget(type)}
                className={`w-12 h-6 rounded-full transition-colors relative ${widgets[type] ? 'bg-indigo-600' : 'bg-zinc-600'}`}
              >
                <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${widgets[type] ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 2. 위치 및 크기 수정 섹션 */}
      <section className="p-6 bg-zinc-800/50 rounded-xl border border-zinc-700/50 text-center">
        <h2 className="text-lg font-bold mb-2">위젯 배치 수정</h2>
        <p className="text-zinc-400 text-sm mb-4">
          활성화하면 위젯을 마우스로 드래그하거나 크기를 조절할 수 있습니다.<br/>
          수정이 끝나면 반드시 저장을 눌러주세요.
        </p>
        
        <button 
          onClick={handleEditMode}
          className={`px-6 py-3 rounded-lg font-bold transition-all ${
            isEditMode 
            ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse' 
            : 'bg-indigo-500 hover:bg-indigo-600 text-white'
          }`}
        >
          {isEditMode ? '수정 완료 (저장 및 고정)' : '위젯 위치/크기 수정하기'}
        </button>
      </section>
    </div>
  );
}