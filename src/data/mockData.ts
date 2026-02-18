export interface Product {
  id: number;
  name: string;
  category: string;
  image: string;
  price: string;
  description: string;
  specs: string[];
  features: ProductFeature[];
  technicalSpecs: TechnicalSpec[];
  inStock: boolean;
  rating: number;
  reviews: number;
  badge?: string;
}

export interface ProductFeature {
  name: string;
  value: string;
  icon?: string;
}

export interface TechnicalSpec {
  label: string;
  value: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Fingerspot Revo W-202BNC',
    category: 'Fingerprint',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    price: 'Hubungi Kami',
    description: 'Mesin absensi sidik jari multi koneksi dengan WiFi. Dapat dihubungkan dengan platform online Fingerspot.io',
    specs: [
      'Hingga 6.000 karyawan',
      '12.000 sidik jari',
      '6.000 kartu',
      '200.000 data absensi',
      'Koneksi WiFi',
      'Baterai cadangan internal',
      'PIN hingga 22 digit',
      'Fitur SSQ (lihat data kehadiran)'
    ],
    features: [
      { name: 'Kapasitas Karyawan', value: '6,000', icon: '👤' },
      { name: 'Sidik Jari', value: '12,000', icon: '👆' },
      { name: 'Kartu', value: '6,000', icon: '💳' },
      { name: 'Data Absensi', value: '200,000', icon: '📊' },
    ],
    technicalSpecs: [
      { label: 'Kapasitas Karyawan', value: '6,000' },
      { label: 'Kapasitas Sidik Jari', value: '12,000' },
      { label: 'Kapasitas Kartu', value: '6,000' },
      { label: 'Data Absensi', value: '200,000' },
      { label: 'PIN Karyawan', value: 'Hingga 22 digit' },
      { label: 'Panjang Nama', value: 'Hingga 15 huruf' },
      { label: 'Koneksi', value: 'WiFi, TCP/IP' },
      { label: 'Baterai Cadangan', value: 'Ya (Internal)' },
      { label: 'Fitur Tambahan', value: 'Scheduled Bell, SSQ' },
      { label: 'Paket Pembelian', value: 'Mesin, Adaptor 5V 2A, Quick Guide, e-Warranty, Bracket' },
    ],
    inStock: true,
    rating: 4.8,
    reviews: 124,
    badge: 'Best Seller',
  },
  {
    id: 2,
    name: 'Fingerspot Revo WFV-208BNC',
    category: 'Palm Vein',
    image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=400&h=400&fit=crop',
    price: 'Hubungi Kami',
    description: 'Mesin absensi touchless dengan identifikasi Vena Telapak Tangan (Palm Vein) dan wajah. Koneksi WiFi untuk akses data praktis',
    specs: [
      'Hingga 2.000 karyawan',
      '1.000 vena telapak tangan',
      '1.000 wajah',
      '10.000 sidik jari',
      '2.000 kartu',
      '200.000 data absensi',
      'Absensi touchless',
      'Akses kontrol pintu'
    ],
    features: [
      { name: 'Kapasitas Karyawan', value: '2,000', icon: '👤' },
      { name: 'Palm Vein', value: '1,000', icon: '🖐️' },
      { name: 'Wajah', value: '1,000', icon: '😊' },
      { name: 'Touchless', value: 'Ya', icon: '✨' },
    ],
    technicalSpecs: [
      { label: 'Kapasitas Karyawan', value: '2,000' },
      { label: 'Vena Telapak Tangan', value: '1,000' },
      { label: 'Wajah', value: '1,000' },
      { label: 'Sidik Jari', value: '10,000' },
      { label: 'Kartu', value: '2,000' },
      { label: 'Data Absensi', value: '200,000' },
      { label: 'PIN Karyawan', value: 'Hingga 22 digit' },
      { label: 'Koneksi', value: 'WiFi, TCP/IP' },
      { label: 'Baterai Cadangan', value: 'Ya (Internal)' },
      { label: 'Fitur Tambahan', value: 'SSQ, Akses Kontrol Pintu' },
      { label: 'Paket Pembelian', value: 'Mesin, Adaptor 12V 2A, Quick Guide, e-Warranty, Bracket' },
    ],
    inStock: true,
    rating: 4.9,
    reviews: 89,
    badge: 'Premium',
  },
  {
    id: 3,
    name: 'Fingerspot Vida W-2411M',
    category: 'Face Recognition',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=400&fit=crop',
    price: 'Hubungi Kami',
    description: 'Mesin absensi touchless dengan identifikasi wajah. Professional Access Control dengan fitur Tamper Button untuk keamanan ekstra',
    specs: [
      'Hingga 3.000 karyawan',
      '3.000 wajah',
      '5.000 kartu',
      '50 administrator',
      '300.000 data absensi',
      'Multi koneksi WiFi/LAN',
      'QR Code support',
      'Professional akses kontrol'
    ],
    features: [
      { name: 'Kapasitas Karyawan', value: '3,000', icon: '👤' },
      { name: 'Wajah', value: '3,000', icon: '😊' },
      { name: 'Kartu', value: '5,000', icon: '💳' },
      { name: 'QR Code', value: 'Ya', icon: '📱' },
    ],
    technicalSpecs: [
      { label: 'Kapasitas Karyawan', value: '3,000' },
      { label: 'Wajah', value: '3,000' },
      { label: 'Kartu Mifare', value: '5,000' },
      { label: 'Administrator', value: '50' },
      { label: 'Data Absensi', value: '300,000' },
      { label: 'Identifikasi', value: 'Wajah, Kartu Mifare, PIN, QR Code' },
      { label: 'Koneksi', value: 'WiFi, LAN, TCP/IP' },
      { label: 'Akses Kontrol', value: 'Professional (atur orang & hari tertentu)' },
      { label: 'Web Service', value: 'Ya (pengaturan jam, shift, departemen)' },
      { label: 'Fitur Keamanan', value: 'Tamper Button' },
      { label: 'Paket Pembelian', value: 'Mesin, Adaptor 12V 1.5A, Quick Guide, e-Warranty, Bracket' },
    ],
    inStock: true,
    rating: 4.7,
    reviews: 156,
    badge: 'New',
  },
  {
    id: 4,
    name: 'Fingerspot Vivo W-2421M',
    category: 'Multi-Biometric',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=400&fit=crop',
    price: 'Hubungi Kami',
    description: 'Mesin absensi touchless dengan multi identifikasi biometrik (Wajah, Sidik Jari, Kartu). Dilengkapi WiFi dan fitur Akses Kontrol',
    specs: [
      'Hingga 1.000 karyawan',
      '1.000 wajah',
      '3.000 sidik jari',
      '5.000 kartu',
      '150.000 data absensi',
      'Multi koneksi WiFi/LAN/USB',
      'Akses kontrol pintu',
      'Web service'
    ],
    features: [
      { name: 'Kapasitas Karyawan', value: '1,000', icon: '👤' },
      { name: 'Multi Biometric', value: 'Wajah, Sidik Jari, Kartu', icon: '🎯' },
      { name: 'Koneksi', value: 'WiFi, LAN, USB', icon: '📶' },
      { name: 'Akses Kontrol', value: 'Ya', icon: '🚪' },
    ],
    technicalSpecs: [
      { label: 'Kapasitas Karyawan', value: '1,000' },
      { label: 'Wajah', value: '1,000' },
      { label: 'Sidik Jari', value: '3,000' },
      { label: 'Kartu Mifare', value: '5,000' },
      { label: 'Data Absensi', value: '150,000' },
      { label: 'Identifikasi', value: 'Wajah, Sidik Jari, Kartu Mifare, PIN' },
      { label: 'Koneksi', value: 'WiFi, LAN, TCP/IP, USB Flashdisk' },
      { label: 'Akses Kontrol', value: 'Ya (Wajah, Sidik Jari, Kartu, PIN)' },
      { label: 'Web Service', value: 'Ya (pengaturan jam, shift, departemen)' },
      { label: 'Paket Pembelian', value: 'Mesin, Adaptor 12V 1A, Quick Guide, e-Warranty, Bracket' },
    ],
    inStock: true,
    rating: 4.8,
    reviews: 145,
  },
  {
    id: 5,
    name: 'Fingerspot DS-11MK',
    category: 'IoT Device',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    price: 'Hubungi Kami',
    description: 'Perangkat absensi IoT yang terintegrasi dengan sistem absensi online Fingerspot.io. Data tersimpan di perangkat dan cloud',
    specs: [
      'Hingga 1.000 karyawan',
      '1.000 wajah',
      '3.000 kartu',
      '50 administrator',
      '100.000 data absensi',
      'Wajib koneksi internet',
      'Cloud Fingerspot.io',
      'Professional akses kontrol'
    ],
    features: [
      { name: 'Kapasitas Karyawan', value: '1,000', icon: '👤' },
      { name: 'IoT', value: 'Cloud Integration', icon: '☁️' },
      { name: 'Wajah', value: '1,000', icon: '😊' },
      { name: 'Kartu', value: '3,000', icon: '💳' },
    ],
    technicalSpecs: [
      { label: 'Kapasitas Karyawan', value: '1,000' },
      { label: 'Wajah', value: '1,000' },
      { label: 'Kartu Mifare', value: '3,000' },
      { label: 'Administrator', value: '50' },
      { label: 'Data Absensi', value: '100,000' },
      { label: 'Identifikasi', value: 'Wajah, Kartu Mifare, PIN' },
      { label: 'Koneksi', value: 'WiFi, LAN (Wajib Internet)' },
      { label: 'Cloud', value: 'Fingerspot.io (Data di perangkat & cloud)' },
      { label: 'Akses Kontrol', value: 'Professional (atur akses ruangan)' },
      { label: 'Paket Pembelian', value: 'Mesin, Voucher Fingerspot.io, Adaptor 12V 2A, Quick Guide, e-Warranty, Bracket' },
    ],
    inStock: true,
    rating: 4.9,
    reviews: 203,
    badge: 'IoT',
  },
];

export const services = [
  {
    id: 1,
    title: 'Installation & Setup',
    description: 'Professional installation of biometric systems with complete configuration',
    icon: '�',
  },
  {
    id: 2,
    title: 'System Integration',
    description: 'Seamless integration with existing HR and payroll systems',
    icon: '🔗',
  },
  {
    id: 3,
    title: 'Maintenance & Support',
    description: '24/7 technical support and regular maintenance services',
    icon: '🛠️',
  },
  {
    id: 4,
    title: 'Training & Consultation',
    description: 'Comprehensive training for administrators and end-users',
    icon: '📚',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'John Doe',
    company: 'PT. Tech Solutions',
    role: 'HR Manager',
    content: 'BST Fingerspot has transformed our attendance management. The system is reliable and easy to use.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Jane Smith',
    company: 'Manufacturing Corp',
    role: 'Operations Director',
    content: 'Excellent service and support. The face recognition system works flawlessly even with masks.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Ahmad Rahman',
    company: 'Retail Chain Indonesia',
    role: 'IT Manager',
    content: 'Professional installation and great after-sales support. Highly recommended!',
    rating: 5,
  },
];

export const stats = [
  { label: 'Happy Clients', value: '500+' },
  { label: 'Devices Installed', value: '2000+' },
  { label: 'Years Experience', value: '10+' },
  { label: 'Support Response', value: '24/7' },
];

export const team = [
  {
    id: 1,
    name: 'Budi Santoso',
    role: 'CEO & Founder',
    image: 'https://via.placeholder.com/300x300/3b82f6/ffffff?text=BS',
  },
  {
    id: 2,
    name: 'Siti Nurhaliza',
    role: 'Technical Director',
    image: 'https://via.placeholder.com/300x300/3b82f6/ffffff?text=SN',
  },
  {
    id: 3,
    name: 'Andi Wijaya',
    role: 'Sales Manager',
    image: 'https://via.placeholder.com/300x300/3b82f6/ffffff?text=AW',
  },
  {
    id: 4,
    name: 'Dewi Lestari',
    role: 'Customer Support Lead',
    image: 'https://via.placeholder.com/300x300/3b82f6/ffffff?text=DL',
  },
];
