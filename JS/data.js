const DEFAULT_SPACES = [
  {
    id: 1,
    name: "آيلاند هيفن | Island Haven",
    area: "غرب غزة - الرمال",
    pricePerHour: 6,
    power: true,
    internet: "سريع ومستقر",
    seatsLeft: 8,
    type: "هادئة"
  },
  {
    id: 2,
    name: "كابريسو كافيه | Caprisso",
    area: "شارع الجلاء",
    pricePerHour: 5,
    power: true,
    internet: "متوسط",
    seatsLeft: 5,
    type: "كافيه عمل"
  },
  {
    id: 3,
    name: "ذا هب | The Hub Space",
    area: "منطقة السرايا",
    pricePerHour: 7,
    power: true,
    internet: "سريع ومستقر",
    seatsLeft: 12,
    type: "هادئة"
  },
  {
    id: 4,
    name: "ورك لاين | WorkLine",
    area: "شارع فلسطين",
    pricePerHour: 4,
    power: false,
    internet: "محدود",
    seatsLeft: 10,
    type: "اجتماعات"
  }
];

function getSpaces() {
  const saved = localStorage.getItem('ws_spaces');
  return saved ? JSON.parse(saved) : DEFAULT_SPACES;
}

function saveSpaces(spaces) {
  localStorage.setItem('ws_spaces', JSON.stringify(spaces));
}

function getBookings() {
  const saved = localStorage.getItem('ws_bookings');
  return saved ? JSON.parse(saved) : [];
}

function saveBookings(bookings) {
  localStorage.setItem('ws_bookings', JSON.stringify(bookings));
}