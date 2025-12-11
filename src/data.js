// 현재 날짜/시간 시뮬레이션 (테스트용: 월요일 09:15)
// 실제 사용 시 new Date() 로직을 그대로 사용하면 됩니다.
export const todayDayIndex = 1; // 1: 월요일
const mockCurrentHour = 9;
const mockCurrentMinute = 15;

export const semesterData = {
  id: '2025-1',
  name: '2025-1학기',
  subjects: [
    {
      id: 'sub-os',
      name: '운영체제',
      professor: '김철수',
      room: '공학관 301호',
      color: 'from-indigo-500 to-purple-600',
      bg: 'bg-indigo-500/20',
      border: 'border-indigo-500/50',
      // 월(1) 09:00~10:30, 수(3) 09:00~10:30
      schedule: [
        { day: 1, start: '09:00', end: '10:30' }, 
        { day: 3, start: '09:00', end: '10:30' }
      ],
      notes: [
        { id: 101, week: 1, title: 'OT 및 개요', content: 'OS 정의...', date: '2025-03-04' }
      ]
    },
    {
      id: 'sub-net',
      name: '컴퓨터 네트워크',
      professor: '이영희',
      room: 'IT관 205호',
      color: 'from-emerald-500 to-teal-600',
      bg: 'bg-emerald-500/20',
      border: 'border-emerald-500/50',
      // 화(2) 13:00~15:00
      schedule: [
        { day: 2, start: '13:00', end: '15:00' }
      ],
      notes: []
    },
    {
      id: 'sub-algo',
      name: '알고리즘',
      professor: '박민수',
      room: '공학관 101호',
      color: 'from-rose-500 to-orange-600',
      bg: 'bg-rose-500/20',
      border: 'border-rose-500/50',
      schedule: [
        { day: 1, start: '11:00', end: '12:30' }
      ],
      notes: []
    }
  ]
};

export const getCurrentClass = () => {
  // 실제 앱에서는 new Date() 사용
  const currentDay = todayDayIndex; 
  const currentMinutes = mockCurrentHour * 60 + mockCurrentMinute; // 현재 9시 15분 가정

  for (const subject of semesterData.subjects) {
    for (const time of subject.schedule) {
      if (time.day === currentDay) {
        const [startH, startM] = time.start.split(':').map(Number);
        const [endH, endM] = time.end.split(':').map(Number);
        const startTotal = startH * 60 + startM;
        const endTotal = endH * 60 + endM;

        if (currentMinutes >= startTotal && currentMinutes < endTotal) {
          return { status: 'ONGOING', subject, timeLeft: endTotal - currentMinutes };
        }
        
        if (startTotal - currentMinutes > 0 && startTotal - currentMinutes <= 30) {
            return { status: 'UPCOMING', subject, timeUntil: startTotal - currentMinutes };
        }
      }
    }
  }
  return null;
};

export const getTodaysClasses = () => {
  return semesterData.subjects.filter(sub => sub.schedule.some(s => s.day === todayDayIndex));
};