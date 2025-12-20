// src/data/mockData.js

export const semesterData = {
  subjects: [
    { 
      id: 1, name: '인공지능개론', professor: '김교수', room: 'A101', 
      color: 'from-blue-500 to-indigo-600',
      time: { day: 1, start: '09:00', end: '10:30' } // 월요일 9시~10시반
    },
    { 
      id: 2, name: '데이터구조', professor: '박교수', room: 'B202', 
      color: 'from-emerald-500 to-teal-600',
      time: { day: 1, start: '13:00', end: '15:00' } // 월요일 13시~15시
    },
    { 
      id: 3, name: '웹프로그래밍', professor: '이교수', room: 'C204', 
      color: 'from-orange-500 to-red-600',
      time: { day: 2, start: '10:00', end: '12:00' } // 화요일 10시~12시
    },
    { 
      id: 4, name: '운영체제', professor: '최교수', room: 'A103', 
      color: 'from-purple-500 to-violet-600',
      time: { day: 3, start: '14:00', end: '16:00' } // 수요일 14시~16시
    },
    { 
      id: 5, name: '알고리즘', professor: '정교수', room: 'D305', 
      color: 'from-pink-500 to-rose-600',
      time: { day: 4, start: '11:00', end: '12:30' } // 목요일 11시~12시반
    },
  ],
  notes: [
    { id: 1, subject: '인공지능개론', title: '딥러닝의 역사와 발전', date: '2025-03-10', content: '퍼셉트론에서 시작하여...' },
    { id: 2, subject: '웹프로그래밍', title: 'React Hooks 정리', date: '2025-03-12', content: 'useState, useEffect의 차이점...' },
    { id: 3, subject: '운영체제', title: '프로세스와 스레드', date: '2025-03-15', content: 'Context Switching 비용에 대해...' },
    { id: 4, subject: '알고리즘', title: 'BFS vs DFS', date: '2025-03-18', content: '그래프 탐색 기법 비교...' },
  ]
};