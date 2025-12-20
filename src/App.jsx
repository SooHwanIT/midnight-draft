import React from 'react';
import ConfigPage from './pages/ConfigPage';
import TimetableWidget from './widgets/TimetableWidget'; // 기존 시간표
import NoteWidget from './widgets/NoteWidget';           // 노트 위젯
import QuickMemoWidget from './widgets/QuickMemoWidget'; // 퀵메모 위젯

// 위젯 공통 래퍼 (수정 모드일 때 테두리 표시 등)
import WidgetWrapper from './components/WidgetWrapper';

function App() {
  const queryParams = new URLSearchParams(window.location.search);
  const mode = queryParams.get('mode');   // 'config'
  const widgetType = queryParams.get('widget'); // 'timetable', 'note', 'quickmemo'

  // 1. 설정 페이지
  if (mode === 'config') {
    return <ConfigPage />;
  }

  // 2. 위젯 렌더링 (WidgetWrapper로 감쌈)
  if (widgetType) {
    let Component;
    switch(widgetType) {
      case 'timetable': Component = TimetableWidget; break;
      case 'note': Component = NoteWidget; break;
      case 'quickmemo': Component = QuickMemoWidget; break;
      case 'timetable': Component = TimetableWidget; break;
      case 'note': Component = NoteWidget; break;
      default: return <div>Unknown Widget</div>;
    }
    
    return (
      <WidgetWrapper type={widgetType}>
        <Component />
      </WidgetWrapper>
    );
  }

  return <div>Load Failed</div>;
}

export default App;