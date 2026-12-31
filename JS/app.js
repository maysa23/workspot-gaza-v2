let selectedSpaceId = null;

function renderSpaces() {
  const container = document.getElementById('spacesList');
  if (!container) return;

  const search = document.getElementById('searchInput').value.toLowerCase();
  const powerOnly = document.getElementById('powerFilter').value;
  const typeFilter = document.getElementById('typeFilter').value;

  const spaces = getSpaces().filter(sp => {
    const matchText = sp.name.toLowerCase().includes(search) || sp.area.toLowerCase().includes(search);
    const matchPower = powerOnly === 'all' || (powerOnly === 'yes' && sp.power);
    const matchType = typeFilter === 'all' || sp.type === typeFilter;
    return matchText && matchPower && matchType;
  });

  if (spaces.length === 0) {
    container.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#64748b;">لا توجد مساحات مطابقة للبحث حالياً.</p>`;
    return;
  }

  container.innerHTML = spaces.map(sp => `
    <div class="card">
      <div>
        <h3>${sp.name}</h3>
        <div class="card-meta">📍 ${sp.area} • ${sp.type}</div>
        <div class="card-badges">
          <span class="badge ${sp.power ? 'badge-ok' : 'badge-off'}">
            ${sp.power ? '⚡ كهرباء متوفرة' : '⚡ لا توجد كهرباء حالياً'}
          </span>
          <span class="badge ${sp.internet === 'سريع ومستقر' ? 'badge-ok' : 'badge-warn'}">
            📶 إنترنت: ${sp.internet}
          </span>
        </div>
      </div>
      <div class="card-footer">
        <div class="price">${sp.pricePerHour} ₪ <small style="font-weight:400;color:#64748b">/ ساعة</small></div>
        <button class="btn btn-primary" onclick="openBooking(${sp.id})">احجز الآن</button>
      </div>
    </div>
  `).join('');
}

function openBooking(spaceId) {
  selectedSpaceId = spaceId;
  const space = getSpaces().find(s => s.id === spaceId);
  document.getElementById('modalSpaceName').textContent = space.name;
  document.getElementById('bookingModal').classList.add('active');
}

function closeBooking() {
  document.getElementById('bookingModal').classList.remove('active');
}

document.addEventListener('DOMContentLoaded', () => {
  renderSpaces();

  ['searchInput', 'powerFilter', 'typeFilter'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', renderSpaces);
  });

  const form = document.getElementById('bookingForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const space = getSpaces().find(s => s.id === selectedSpaceId);
      const hours = Number(document.getElementById('userHours').value);
      const booking = {
        id: 'WS-' + Math.floor(1000 + Math.random() * 9000),
        spaceName: space.name,
        userName: document.getElementById('userName').value,
        userPhone: document.getElementById('userPhone').value,
        hours: hours,
        total: hours * space.pricePerHour,
        date: new Date().toLocaleDateString('ar-EG')
      };

      const bookings = getBookings();
      bookings.unshift(booking);
      saveBookings(bookings);

      form.reset();
      closeBooking();
      alert(`✅ تم تأكيد حجزك بنجاح!\nرقم الحجز: ${booking.id}\nالإجمالي: ${booking.total} ₪`);
    });
  }
});