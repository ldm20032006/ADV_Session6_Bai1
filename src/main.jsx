import {createRoot} from 'react-dom/client';
import {useState} from 'react';
import RoomsScreen from './RoomsScreen.jsx';
import MyBookingsScreen from './MyBookingsScreen.jsx';
import './styles.css';

function App() {
  const [screen, setScreen] = useState('rooms');
  return (
    <main>
      <h1>Đặt phòng họp</h1>
      {/* Tab đang chọn dùng màu chủ đạo đỏ #b3121b (AGENTS.md #1) */}
      <nav>
        <button
          className={screen === 'rooms' ? 'btn-primary' : 'btn-secondary'}
          onClick={() => setScreen('rooms')}
        >
          Phòng họp
        </button>
        <button
          className={screen === 'bookings' ? 'btn-primary' : 'btn-secondary'}
          onClick={() => setScreen('bookings')}
        >
          Lịch của tôi
        </button>
      </nav>
      {screen === 'rooms' && <RoomsScreen />}
      {screen === 'bookings' && <MyBookingsScreen />}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
