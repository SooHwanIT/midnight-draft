import React, { useState, useEffect } from 'react';
const { ipcRenderer } = window.require('electron');

export default function WidgetWrapper({ children, type }) {
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    // 메인 프로세스에서 수정 모드 변경 신호 수신
    ipcRenderer.on('edit-mode-changed', (e, mode) => {
      setIsEditMode(mode);
    });
    return () => ipcRenderer.removeAllListeners('edit-mode-changed');
  }, []);

  return (
    <div className={`h-full w-full flex flex-col ${isEditMode ? 'bg-black/80 border-2 border-dashed border-yellow-400' : ''}`}>
      {/* 수정 모드일 때만 보이는 드래그 핸들 */}
      {isEditMode && (
        <div className="h-6 bg-yellow-500 text-black text-xs font-bold flex items-center justify-center cursor-move select-none" style={{WebkitAppRegion: 'drag'}}>
          {type.toUpperCase()} (이동 가능)
        </div>
      )}
      
      {/* 실제 위젯 콘텐츠 */}
      <div className="flex-1 overflow-hidden relative">
        {children}
      </div>
      
      {/* 수정 모드일 때 리사이즈 힌트 */}
      {isEditMode && (
        <div className="absolute bottom-0 right-0 w-4 h-4 bg-yellow-500 cursor-se-resize clip-path-triangle"></div>
      )}
    </div>
  );
}