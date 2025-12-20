// electron/store.js
import Store from 'electron-store';

const store = new Store({
  defaults: {
    widgets: {
      timetable: { 
        enabled: true, 
        x: 100, y: 100, width: 400, height: 600 
      },
      note: { 
        enabled: false, 
        x: 520, y: 100, width: 300, height: 400 
      },
      quickmemo: { 
        enabled: false, 
        x: 100, y: 720, width: 300, height: 200 
      }
    }
  }
});

export default store;