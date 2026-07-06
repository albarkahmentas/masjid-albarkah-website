# Website Masjid Jami' Al Barkah Menteng Atas

## Deskripsi

Website resmi Masjid Jami' Al Barkah Menteng Atas yang menampilkan informasi lengkap tentang kegiatan masjid, kajian agama, layanan ZISWAF, unit usaha, dan dokumentasi kegiatan.

## Fitur Utama

✅ **Beranda** - Landing page dengan informasi terkini
✅ **Profil** - Visi, misi, dan sejarah masjid
✅ **Kegiatan** - Daftar kegiatan rutin dan event khusus
✅ **Kajian Agama** - Jadwal pengajian dan program pendidikan
✅ **Ruang Usaha** - Info unit bisnis masjid (Travel, Percetakan, Makan & Minuman, Properti)
✅ **ZISWAF** - Formulir donasi online dan transparansi pengelolaan
✅ **Galeri** - Dokumentasi foto dan video kegiatan
✅ **Artikel** - Blog dan berita masjid
✅ **Jadwal Sholat** - Jadwal sholat real-time
✅ **Kontak** - Form kontak dan informasi lokasi
✅ **Admin Dashboard** - Panel untuk mengelola konten (dalam tahap pengembangan)

## Tech Stack

- **Framework**: Next.js 14 (React)
- **Styling**: Tailwind CSS
- **Database**: Firebase (planned)
- **API**: Aladhan Prayer Times API
- **Deployment**: Vercel (planned)

## Instalasi & Setup

### Prerequisites
- Node.js 16+ dan npm/yarn

### Langkah Instalasi

1. Clone repository
```bash
git clone https://github.com/albarkahmentas/masjid-albarkah-website.git
cd masjid-albarkah-website
```

2. Install dependencies
```bash
npm install
# atau
yarn install
```

3. Setup environment variables
```bash
cp .env.local.example .env.local
# Edit .env.local dengan konfigurasi Anda
```

4. Run development server
```bash
npm run dev
# atau
yarn dev
```

5. Buka http://localhost:3000 di browser Anda

## Struktur Project

```
masjid-albarkah-website/
├── public/                 # File statis
├── src/
│   ├── components/        # React components
│   ├── pages/            # Next.js pages (routes)
│   ├── styles/           # Global CSS
│   └── utils/            # Utility functions
├── .env.local.example    # Environment variables template
├── next.config.js        # Next.js configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── package.json          # Project dependencies
```

## Panduan Admin

### Mengelola Konten

Saat ini konten masih di-hardcode dalam components. Untuk update konten, edit file yang relevan di folder `src/pages/` atau `src/components/`.

### Update Kegiatan
Edit file: `src/pages/kegiatan.jsx`

### Update Kajian
Edit file: `src/pages/kajian.jsx`

### Update Ruang Usaha
Edit file: `src/pages/ruang-usaha.jsx`

### Update Artikel
Edit file: `src/pages/artikel.jsx`

## Deployment

### Deploy ke Vercel

1. Push code ke GitHub
2. Login ke [Vercel.com](https://vercel.com)
3. Import project dari GitHub
4. Configure environment variables
5. Deploy

```bash
# Atau gunakan Vercel CLI
npm i -g vercel
vercel
```

## Rencana Pengembangan

- [ ] Admin Dashboard
- [ ] Database Firebase Integration
- [ ] Payment Gateway Integration (untuk ZISWAF)
- [ ] Email Notification System
- [ ] SEO Optimization
- [ ] Multi-language Support
- [ ] Progressive Web App (PWA)

## Kontribusi

Untuk berkontribusi, silakan:

1. Fork repository
2. Buat branch feature (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buka Pull Request

## Support

📞 **Hubungi Kami**
- WhatsApp: +62 851-6366-8881
- Email: masjidalbarkahmentas@gmail.com
- Alamat: Jl. Menteng Atas Selatan III Rt.01 Rw.13, Jakarta Selatan

## License

Proyek ini dibuat untuk kepentingan Masjid Jami' Al Barkah Menteng Atas.

## Gratitude

Dibuat dengan ❤️ dan doa untuk kemakmuran Masjid Jami' Al Barkah dan kesejahteraan umat Islam.

---

© 2024 Masjid Jami' Al Barkah Menteng Atas. All rights reserved.
