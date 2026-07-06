import Link from 'next/link'

export default function NewsSection() {
  const news = [
    {
      id: 1,
      title: 'Ramadan 2024 - Program Khusus Tarawih',
      excerpt: 'Masjid Al Barkah menyiapkan program tarawih dan berbagai kegiatan menarik selama bulan Ramadan...',
      date: '2024-01-15'
    },
    {
      id: 2,
      title: 'Launching Unit Usaha Travel Umrah',
      excerpt: 'Dengan semangat memberdayakan ekonomi umat, masjid meluncurkan unit travel umrah dan haji yang profesional...',
      date: '2024-01-10'
    },
    {
      id: 3,
      title: 'Program Donasi Hari Raya Berhasil Dikumpulkan',
      excerpt: 'Terima kasih atas kontribusi dan kepedulian semua umat untuk memakmurkan masjid dan membantu yang membutuhkan...',
      date: '2024-01-05'
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-masjid-green text-center mb-12">Berita Terbaru</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {news.map((item) => (
            <article key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
              <div className="bg-gradient-to-r from-masjid-green to-masjid-green h-32"></div>
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-2">{item.date}</p>
                <h3 className="text-lg font-bold text-masjid-green mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm line-clamp-3">{item.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
        
        <div className="text-center">
          <Link href="/artikel" className="text-masjid-green font-bold hover:underline">
            Baca Semua Berita →
          </Link>
        </div>
      </div>
    </section>
  )
}
