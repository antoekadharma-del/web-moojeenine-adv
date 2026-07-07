import { Service, PortfolioItem, TeamMember } from './types';

export const SERVICES_DATA: Service[] = [
  {
    id: 'digital-offset',
    title: 'Cetak Digital & Offset',
    description: 'Solusi cetak berkualitas tinggi untuk kebutuhan bisnis Anda. Mulai dari kartu nama, brosur, flyer, katalog produk, hingga buku tahunan dengan presisi warna yang mendekati sempurna.',
    iconName: 'Printer',
    features: [
      'Presisi warna tinggi dengan kalibrasi harian',
      'Pilihan kertas terlengkap (Art Paper, Ivory, Linen, Fancy Paper)',
      'Tanpa batas minimum pemesanan untuk cetak digital',
      'Kecepatan produksi kilat (bisa selesai dalam 24 jam)'
    ]
  },
  {
    id: 'kemasan-premium',
    title: 'Kemasan & Box Premium',
    description: 'Tingkatkan nilai jual produk Anda dengan kemasan kustom yang elegan. Kami melayani pembuatan hard box, soft box, paper bag, dan corrugated box dengan teknik finishing premium.',
    iconName: 'Package',
    features: [
      'Desain pola box (dieline) kustom sesuai dimensi produk',
      'Finishing mewah: Hot Stamping (Foil Emas/Perak), Emboss, & Spot UV',
      'Bahan food-grade aman untuk produk kuliner',
      'Pilihan laminasi Doff (matte) atau Glossy berkualitas tinggi'
    ]
  },
  {
    id: 'media-promosi',
    title: 'Media Promosi & Display',
    description: 'Sampaikan pesan brand Anda dengan jelas melalui media promosi luar ruangan (outdoor) dan dalam ruangan (indoor). Banner, roll-up banner, poster besar, hingga neon box.',
    iconName: 'Megaphone',
    features: [
      'Cetak lebar (wide format) dengan tinta tahan cuaca & sinar UV',
      'Bahan premium: Flexi Jerman, Albatros, Luster, dan Canvas',
      'Sudah termasuk sistem display yang kokoh (Y-Banner, Roll-Up)',
      'Tahan lama untuk penggunaan jangka panjang'
    ]
  },
  {
    id: 'merchandise-kreatif',
    title: 'Merchandise & Gift Korporat',
    description: 'Bangun loyalitas klien dan karyawan dengan merchandise fungsional berkualitas tinggi. Mulai dari pulpen kustom, mug, tumbler termos, notebook agenda, hingga t-shirt dan totebag bordir/sablon.',
    iconName: 'Gift',
    features: [
      'Grafir laser presisi tinggi pada media logam atau kayu',
      'Sablon awet tahan lama dengan teknik DTF & UV Printing',
      'Paket box gift set eksklusif untuk acara korporat',
      'Harga bersaing untuk pemesanan skala besar'
    ]
  },
  {
    id: 'desain-pra-cetak',
    title: 'Jasa Desain & Pra-Cetak',
    description: 'Belum memiliki file siap cetak? Tim desainer kami siap membantu mewujudkan konsep visual Anda, sekaligus memverifikasi bahwa file Anda memenuhi standar cetak profesional.',
    iconName: 'Layers',
    features: [
      'Konsultasi pemilihan material dan finishing terbaik',
      'Pemeriksaan komprehensif layout, bleed, dan color space (CMYK)',
      'Pembuatan sampel fisik (mockup) sebelum produksi massal',
      'Desain eksklusif disesuaikan dengan identitas brand Anda'
    ]
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'port-stationery',
    title: 'Identity Branding & Stationery Kit',
    category: 'Stationery',
    imageUrl: '/src/assets/images/portfolio_stationery_1783251362933.jpg',
    description: 'Paket lengkap kartu nama, kop surat, amplop, dan notebook eksklusif menggunakan kertas bertekstur mewah dengan aksen emboss logo foil oranye orisinal untuk startup teknologi.'
  },
  {
    id: 'port-packaging',
    title: 'Kemasan Kosmetik Organik Premium',
    category: 'Packaging',
    imageUrl: '/src/assets/images/portfolio_packaging_1783251376573.jpg',
    description: 'Desain dan produksi boks kosmetik berbahan kertas daur ulang tebal dengan laminasi sentuhan lembut (soft-touch) dan detail foil emas ramah lingkungan.'
  },
  {
    id: 'port-menu',
    title: 'Buku Menu & Tent Card Restoran',
    category: 'Media Promosi',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop',
    description: 'Buku menu bersampul kulit sintetis dengan jilid baut kuningan dan cetak halaman dalam anti-air berkualitas tinggi untuk restoran fine dining bernuansa modern.'
  },
  {
    id: 'port-giftset',
    title: 'Gift Set Seminar Nasional',
    category: 'Merchandise',
    imageUrl: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=600&auto=format&fit=crop',
    description: 'Paket suvenir seminar eksklusif berupa tumbler stainless steel yang digrafir nama peserta, agenda softcover custom, dan tas kanvas tebal dengan jahitan kuat.'
  }
];

export const TEAM_DATA: TeamMember[] = [
  {
    id: 'team-moojee',
    name: 'Mujianto (Moojee)',
    role: 'Founder & Master Printer',
    photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop',
    bio: 'Berpengalaman lebih dari 15 tahun di dunia percetakan offset dan digital. Mujianto mengawasi setiap proses produksi dari pemilihan kertas hingga setelan mesin untuk memastikan kualitas cetak tanpa cela.'
  },
  {
    id: 'team-nina',
    name: 'Nina Kartika',
    role: 'Co-Founder & Direktur Desain',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
    bio: 'Lulusan Desain Komunikasi Visual yang mendedikasikan keahliannya untuk menerjemahkan nilai brand klien ke dalam media cetak. Spesialis dalam pencocokan warna (color-matching) yang presisi.'
  },
  {
    id: 'team-dimas',
    name: 'Dimas Prasetyo',
    role: 'Kepala Produksi & Finishing',
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop',
    bio: 'Seorang perfeksionis dalam hal kerapian lipatan, presisi potongan pisau pond, dan kilau laminasi foil emas. Dimas memastikan setiap produk akhir melewati kontrol kualitas yang sangat ketat.'
  }
];

export const TESTIMONIALS_DATA = [
  {
    name: 'Hendra Wijaya',
    company: 'CEO Kahayan Coffee',
    text: 'moojeenine.adv luar biasa! Kami memesan boks kemasan kopi kustom dan hasilnya sangat rapi. Warna oranye khas brand kami tercetak dengan sempurna, konsisten di seluruh cetakan. Sangat merekomendasikan agensi percetakan rumahan rasa korporasi ini!',
    rating: 5
  },
  {
    name: 'Santi Susanti',
    company: 'Marketing Manager Giga Glow',
    text: 'Sangat terbantu dengan layanan pra-cetak mereka. File desain kami yang awalnya pecah dan kurang bleed diperbaiki oleh Bu Nina secara gratis sebelum naik cetak. Hasil kartu nama dan booklet promosi kami sangat elegan!',
    rating: 5
  },
  {
    name: 'Rian Ariyanto',
    company: 'Event Organizer Spektra',
    text: 'Waktu produksi yang sangat fleksibel dan bersahabat. Kami butuh 150 buah tumbler grafir dan roll-up banner dalam 2 hari untuk event mendadak, dan moojeenine mampu menyelesaikannya tepat waktu tanpa mengurangi kualitas.',
    rating: 5
  }
];

export const FAQS_DATA = [
  {
    question: 'Apakah bisa memesan cetakan jika belum memiliki desain?',
    answer: 'Tentu saja! Kami memiliki layanan Jasa Desain & Pra-Cetak. Tim desainer kami yang dipimpin oleh Bu Nina siap membantu merancang desain kustom mulai dari konsep awal hingga siap naik cetak.'
  },
  {
    question: 'Berapa minimal jumlah pemesanan (Minimum Order Quantity)?',
    answer: 'Untuk cetak digital (seperti kartu nama, brosur, flyer kustom), tidak ada minimal pemesanan (bisa cetak satuan). Namun, untuk cetak offset atau kemasan box premium, kami menyarankan jumlah tertentu (misal: 100 atau 500 pcs) agar biaya per item menjadi jauh lebih ekonomis.'
  },
  {
    question: 'Bagaimana proses kontrol warna (color control) agar sesuai desain?',
    answer: 'Kami mengkalibrasi mesin digital cetak kami setiap hari menggunakan alat spektrofotometer profesional. Untuk pesanan bernilai besar atau warna krusial, kami menyediakan mockup fisik gratis sehingga Anda bisa memeriksa warna langsung di atas kertas sebelum produksi massal dimulai.'
  },
  {
    question: 'Apakah moojeenine.adv melayani pengiriman luar kota?',
    answer: 'Ya, kami mengirim ke seluruh wilayah Indonesia menggunakan layanan kargo terpercaya yang dilengkapi asuransi. Setiap pesanan dikemas ekstra aman menggunakan pelindung plastik anti-air, bubble wrap tebal, dan kardus pelindung ganda.'
  },
  {
    question: 'Berapa lama estimasi waktu pengerjaan?',
    answer: 'Untuk cetak digital standar biasanya memakan waktu 1-2 hari kerja setelah desain disetujui. Untuk produk dengan finishing khusus seperti laminasi foil emas atau pembuatan box premium, estimasi pengerjaannya berkisar antara 5-10 hari kerja tergantung tingkat kerumitan.'
  }
];
