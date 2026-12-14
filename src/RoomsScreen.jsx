import {useEffect, useState} from 'react';

const emptyForm = {roomId: '', owner: 'Nam', title: '', date: '', startTime: '09:00', endTime: '10:00'};

export default function RoomsScreen() {
  const [rooms, setRooms] = useState([]);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/rooms').then(r => r.json()).then(data => {
      setRooms(data);
      if (data.length > 0) {
        setSelected(data[0]);
        setForm(f => ({...f, roomId: String(data[0].id)}));
      }
    });
  }, []);

  const field = (name) => ({
    value: form[name],
    onChange: (e) => setForm({...form, [name]: e.target.value}),
  });

  const selectRoom = (room) => {
    setSelected(room);
    setForm(f => ({...f, roomId: String(room.id)}));
    setMessage('');
  };

  const submit = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify(form),
    });
    const result = await res.json();
    setMessage(res.ok ? 'Đặt phòng thành công!' : result.error);
  };

  return (
    <div>
      <h2>Phòng họp</h2>

      {/* Danh sách phòng dạng thẻ — không dùng bảng (AGENTS.md #3) */}
      <div className="room-list">
        {rooms.map(room => (
          <div
            key={room.id}
            className={`room-card${selected?.id === room.id ? ' selected' : ''}`}
            onClick={() => selectRoom(room)}
          >
            <strong>{room.name}</strong>
            <span>Sức chứa: {room.capacity} người</span>
          </div>
        ))}
      </div>

      {/* Form đặt phòng — chỉ hiện khi đã chọn phòng */}
      {selected && (
        <form onSubmit={submit} className="booking-form">
          <h3>Đặt phòng: {selected.name}</h3>
          <label>
            Nội dung họp
            <input {...field('title')} required placeholder="Nhập tên cuộc họp" />
          </label>
          <label>
            Ngày
            <input type="date" {...field('date')} required />
          </label>
          <label>
            Từ
            <input type="time" {...field('startTime')} required />
          </label>
          <label>
            Đến
            <input type="time" {...field('endTime')} required />
          </label>
          {/* Nút chính dùng màu đỏ #b3121b (AGENTS.md #1) */}
          <button type="submit" className="btn-primary">Đặt phòng</button>
          {message && <p className="message">{message}</p>}
        </form>
      )}
    </div>
  );
}
