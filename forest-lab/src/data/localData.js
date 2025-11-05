export const defaultTools = [
  {
    id: 'bor-riap',
    name: 'Bor Riap',
    description:
      'Digunakan untuk mengambil sampel inti batang pohon secara non-destruktif guna analisis pertumbuhan dan umur pohon.',
    safetyTips: [
      'Selalu gunakan pelindung tangan anti-slip saat mengoperasikan bor.',
      'Pastikan area sekitar batang bebas dari orang lain sebelum mengebor.',
    ],
    maintenance:
      'Bersihkan mata bor setelah digunakan dan simpan dalam wadah kering untuk mencegah karat.',
    image:
      'https://images.unsplash.com/photo-1523419409543-0c1df022bddc?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'gps',
    name: 'GPS Handheld',
    description:
      'Perangkat penentu posisi yang digunakan untuk memetakan lokasi petak penelitian dan jalur evakuasi.',
    safetyTips: [
      'Lakukan kalibrasi kompas digital sebelum mulai bekerja.',
      'Jaga perangkat tetap kering dan lindungi dari benturan keras.',
    ],
    maintenance:
      'Isi ulang baterai sebelum masuk lapangan dan simpan di tas pelindung yang empuk.',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ph-meter',
    name: 'pH Meter',
    description:
      'Alat untuk mengukur tingkat keasaman atau kebasaan sampel tanah dan air dalam riset kehutanan.',
    safetyTips: [
      'Gunakan sarung tangan nitril ketika menangani larutan buffer.',
      'Jangan merendam elektroda melebihi batas maksimum yang dianjurkan.',
    ],
    maintenance:
      'Bilas elektroda dengan air suling setelah setiap pengukuran dan simpan dalam larutan penyimpanan.',
    image:
      'https://images.unsplash.com/photo-1507120410856-1f35574c3b45?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'helm-k3',
    name: 'Helm K3',
    description:
      'Pelindung kepala standar yang wajib digunakan di area laboratorium lapangan untuk mencegah cedera dari benda jatuh.',
    safetyTips: [
      'Pastikan strap helm terpasang erat tetapi nyaman.',
      'Periksa retakan atau kerusakan sebelum dipakai dan ganti bila ditemukan cacat.',
    ],
    maintenance:
      'Simpan helm di tempat sejuk dan terhindar dari sinar matahari langsung untuk memperpanjang umur bahan.',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'sarung-tangan',
    name: 'Sarung Tangan Anti-Sela',
    description:
      'Melindungi tangan dari luka sayat saat menangani spesimen tumbuhan atau mengoperasikan alat tajam.',
    safetyTips: [
      'Gunakan ukuran yang sesuai agar grip tetap maksimal.',
      'Ganti sarung tangan jika permukaan mulai aus atau sobek.',
    ],
    maintenance:
      'Cuci dengan deterjen lembut dan keringkan secara alami jauh dari sumber panas langsung.',
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'first-aid',
    name: 'Kotak P3K Lapangan',
    description:
      'Berisi peralatan pertolongan pertama yang wajib tersedia saat melakukan kegiatan lapangan kehutanan.',
    safetyTips: [
      'Periksa tanggal kedaluwarsa obat-obatan sebelum keberangkatan.',
      'Catat penggunaan setiap item untuk memudahkan pengisian ulang.',
    ],
    maintenance:
      'Lakukan inventaris bulanan dan simpan di tempat yang mudah dijangkau tetapi terlindungi dari kelembapan.',
    image:
      'https://images.unsplash.com/photo-1517061497281-735cdd12aa3d?auto=format&fit=crop&w=800&q=80',
  },
]

export const defaultQuizQuestions = [
  {
    id: 'q1',
    toolId: 'bor-riap',
    question: 'Apa fungsi utama Bor Riap dalam kegiatan penelitian kehutanan?',
    options: [
      'Mengukur ketebalan kulit kayu secara cepat',
      'Mengambil sampel inti batang untuk analisis pertumbuhan',
      'Membuat lubang tanam bibit baru',
      'Mengukur kelembapan kayu di lapangan',
    ],
    answerIndex: 1,
    explanation:
      'Bor Riap digunakan untuk mengambil sampel inti batang secara non-destruktif sehingga peneliti dapat menganalisis riap (pertumbuhan) pohon.',
  },
  {
    id: 'q2',
    toolId: 'gps',
    question: 'Langkah K3 apa yang harus dilakukan sebelum menggunakan GPS handheld?',
    options: [
      'Mematikan fitur kompas agar baterai hemat',
      'Kalibrasi kompas digital dan memastikan baterai penuh',
      'Mengurangi tingkat kecerahan layar semaksimal mungkin',
      'Menyimpan koordinat secara manual setiap 5 menit',
    ],
    answerIndex: 1,
    explanation:
      'Kalibrasi memastikan akurasi arah dan baterai penuh menjaga perangkat siap digunakan sepanjang kegiatan lapangan.',
  },
  {
    id: 'q3',
    toolId: 'ph-meter',
    question: 'Apa tindakan perawatan penting setelah menggunakan pH meter?',
    options: [
      'Mengeringkan elektroda dengan tisu kasar',
      'Menyimpan elektroda dalam larutan penyimpanan khusus',
      'Membiarkan elektroda terpapar udara selama 1 jam',
      'Mengganti elektroda setiap kali selesai pengukuran',
    ],
    answerIndex: 1,
    explanation:
      'Elektroda pH meter harus direndam dalam larutan penyimpanan agar tetap terhidrasi dan akurat pada penggunaan berikutnya.',
  },
  {
    id: 'q4',
    toolId: 'helm-k3',
    question: 'Mengapa helm K3 harus diperiksa sebelum digunakan?',
    options: [
      'Untuk memastikan warna helm sesuai dengan lokasi kerja',
      'Untuk memastikan tidak ada retakan atau kerusakan struktural',
      'Untuk menyesuaikan helm dengan seragam lapangan',
      'Untuk mencatat nomor seri helm setiap hari',
    ],
    answerIndex: 1,
    explanation:
      'Helm yang retak atau rusak tidak mampu melindungi kepala dari benturan sehingga wajib diperiksa sebelum dipakai.',
  },
  {
    id: 'q5',
    toolId: 'sarung-tangan',
    question: 'Kapan sarung tangan anti-sela perlu diganti?',
    options: [
      'Setiap selesai kegiatan lapangan',
      'Ketika permukaan mulai aus atau muncul sobekan',
      'Saat melakukan kegiatan di area basah',
      'Ketika helm K3 juga perlu diganti',
    ],
    answerIndex: 1,
    explanation:
      'Sarung tangan yang aus atau sobek tidak lagi memberikan perlindungan maksimal, sehingga harus segera diganti.',
  },
  {
    id: 'q6',
    toolId: 'first-aid',
    question: 'Apa prosedur standar untuk kotak P3K sebelum keberangkatan ke lapangan?',
    options: [
      'Mengurangi jumlah perban agar ringan dibawa',
      'Memastikan seluruh obat belum melewati tanggal kedaluwarsa',
      'Menyimpan semua obat ke dalam satu wadah tanpa sekat',
      'Mengosongkan kotak P3K agar dapat diisi ulang di lokasi',
    ],
    answerIndex: 1,
    explanation:
      'Memeriksa tanggal kedaluwarsa memastikan setiap item dalam P3K aman dan efektif ketika dibutuhkan.',
  },
]

export const defaultQuizDurationSeconds = 120
