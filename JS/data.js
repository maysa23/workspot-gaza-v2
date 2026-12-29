const WORKSPACES_DATA = [
  {
    id: 1,
    name: "Island Haven (آيلاند هيفن)",
    area: "غزة - موقع مركزي (يُرسل بعد التأكيد)",
    pricePerHour: 0,
    priceLabel: "مجانية للأعضاء",
    type: "حاضنة مهارات",
    power: "مستقرة",
    internet: "إنترنت مستقر",
    quiet: true,
    hours: "السبت–الخميس 09:00–17:00",
    totalCapacityNote: "70 مقعداً معلناً",
    seats: [
      { id: "s1", label: "A1", taken: false },
      { id: "s2", label: "A2", taken: true },
      { id: "s3", label: "A3", taken: false },
      { id: "s4", label: "A4", taken: false },
      { id: "s5", label: "B1", taken: false },
      { id: "s6", label: "B2", taken: true },
      { id: "s7", label: "B3", taken: false },
      { id: "s8", label: "B4", taken: false }
    ]
  },
  {
    id: 2,
    name: "مساحة السرايا الهادئة (Demo)",
    area: "غرب غزة - السرايا",
    pricePerHour: 9,
    type: "مساحة تجريبية",
    power: "مولد دوري",
    internet: "إنترنت مشترك",
    quiet: true,
    hours: "بيانات تجريبية",
    seats: [
      { id: "s1", label: "A1", taken: false },
      { id: "s2", label: "A2", taken: false },
      { id: "s3", label: "A3", taken: true },
      { id: "s4", label: "A4", taken: false },
      { id: "s5", label: "B1", taken: false },
      { id: "s6", label: "B2", taken: false },
      { id: "s7", label: "B3", taken: true },
      { id: "s8", label: "B4", taken: false }
    ]
  },
  {
    id: 3,
    name: "كابريسو — ركن العمل (Demo)",
    area: "غزة - وسط / الجلاء",
    pricePerHour: 12,
    type: "مساحة تجريبية",
    power: "مستقرة",
    internet: "واي فاي سريع",
    quiet: false,
    hours: "بيانات تجريبية",
    seats: [
      { id: "s1", label: "A1", taken: true },
      { id: "s2", label: "A2", taken: false },
      { id: "s3", label: "A3", taken: false },
      { id: "s4", label: "A4", taken: true },
      { id: "s5", label: "B1", taken: false },
      { id: "s6", label: "B2", taken: false },
      { id: "s7", label: "B3", taken: false },
      { id: "s8", label: "B4", taken: true }
    ]
  },
  {
    id: 4,
    name: "ركن الجلاء التقني (Demo)",
    area: "غزة - وسط / الجلاء",
    pricePerHour: 11,
    type: "مساحة تجريبية",
    power: "مستقرة",
    internet: "فايبر 50Mbps",
    quiet: true,
    hours: "بيانات تجريبية",
    seats: [
      { id: "s1", label: "A1", taken: false },
      { id: "s2", label: "A2", taken: false },
      { id: "s3", label: "A3", taken: false },
      { id: "s4", label: "A4", taken: true },
      { id: "s5", label: "B1", taken: true },
      { id: "s6", label: "B2", taken: false },
      { id: "s7", label: "B3", taken: false },
      { id: "s8", label: "B4", taken: false }
    ]
  },
  {
    id: 5,
    name: "مساحة فلسطين للعمل (Demo)",
    area: "شارع فلسطين",
    pricePerHour: 8,
    type: "مساحة تجريبية",
    power: "مولد دوري",
    internet: "4G ثابت",
    quiet: true,
    hours: "بيانات تجريبية",
    seats: [
      { id: "s1", label: "A1", taken: true },
      { id: "s2", label: "A2", taken: true },
      { id: "s3", label: "A3", taken: false },
      { id: "s4", label: "A4", taken: false },
      { id: "s5", label: "B1", taken: false },
      { id: "s6", label: "B2", taken: true },
      { id: "s7", label: "B3", taken: false },
      { id: "s8", label: "B4", taken: false }
    ]
  },
  {
    id: 6,
    name: "استوديو النصر المشترك (Demo)",
    area: "شارع فلسطين",
    pricePerHour: 10,
    type: "مساحة تجريبية",
    power: "مستقرة",
    internet: "فايبر 100Mbps",
    quiet: false,
    hours: "بيانات تجريبية",
    seats: [
      { id: "s1", label: "A1", taken: false },
      { id: "s2", label: "A2", taken: true },
      { id: "s3", label: "A3", taken: true },
      { id: "s4", label: "A4", taken: false },
      { id: "s5", label: "B1", taken: false },
      { id: "s6", label: "B2", taken: false },
      { id: "s7", label: "B3", taken: true },
      { id: "s8", label: "B4", taken: true }
    ]
  }
];