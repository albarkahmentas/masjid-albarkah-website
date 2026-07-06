import Link from 'next/link'

export default function HeroSection() {
  return (
    <div className="bg-gradient-to-r from-masjid-green to-masjid-green bg-cover bg-center py-20 text-white text-center">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-5xl font-bold mb-4">🕌 Masjid Jami' Al Barkah</h1>
        <h2 className="text-3xl text-masjid-gold mb-6">Menteng Atas</h2>
        <p className="text-xl mb-8 opacity-95">
          Pusat Ibadah, Dakwah, Pendidikan, dan Pemberdayaan Ekonomi Umat
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/profil" className="bg-masjid-gold text-masjid-green px-6 py-3 rounded-lg font-bold hover:bg-yellow-400 transition">
            Tentang Kami
          </Link>
          <Link href="/kontak" className="bg-white text-masjid-green px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition">
            Hubungi Kami
          </Link>
        </div>
      </div>
    </div>
  )
}
