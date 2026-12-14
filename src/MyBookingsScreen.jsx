import {useEffect, useState} from 'react';

// Chuyển yyyy-mm-dd → dd/mm/yyyy để hiển thị (AGENTS.md #2)
function formatDate(isoDate) {
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
}

export default function MyBookingsScreen() {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState('');

  const load = () => {
    fetch('/api/bookings?owner=Nam').then(r => r.json()).then(setBookings);
  };

  useEffect(() => { load(); }, []);

  const cancel = async (id) => {
    // Xác nhận trước khi hủy (AGENTS.md #5)
    const confirmed = window.confirm('Bạn có chắc muốn hủy lịch này không?');
    if (!confirmed) return;

    const res = await fetch(`/api/bookings/${id}`, {
      method: 'PATCH',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify({status: 'cancelled'}),
    });
    const result = await res.json();
    // Thông báo tiếng Việt (AGENTS.md #6)
    setMessage(res.ok ? 'Đã hủy lịch thành công.' : result.error);
    if (res.ok) load();
  };

  return (
    <div>
      <h2>Lịch của tôi</h2>
      {message && <p className="message">{message}</p>}

      {/* Danh sách lịch dạng thẻ — không dùng bảng (AGENTS.md #3) */}
      {bookings.length === 0 && <p>Chưa có lịch nào.</p>}
      <div className="booking-list">
        {bookings.map(b => (
          <div key={b.id} className={`booking-card${b.status === 'cancelled' ? ' cancelled' : ''}`}>
            <div className="booking-card-header">
              <strong>{b.title}</strong>
              <span className={`status-badge ${b.status}`}>
                {b.status === 'active' ? 'Đang hoạt động' : 'Đã hủy'}
              </span>
            </div>
            <div className="booking-card-body">
              {/* Ngày hiển thị dd/mm/yyyy (AGENTS.md #2) */}
              <span>📅 {formatDate(b.date)}</span>
              <span>🕐 {b.start_time} – {b.end_time}</span>
              <span>📍 {b.room_name}</span>
            </div>
            {/* Lịch đã hủy vẫn hiển thị, chỉ ẩn nút hủy (AGENTS.md #4) */}
            {b.status === 'active' && (
              <button className="btn-cancel" onClick={() => cancel(b.id)}>Hủy lịch</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
