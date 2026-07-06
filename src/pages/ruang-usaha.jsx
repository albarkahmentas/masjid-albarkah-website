import Head from 'next/head'
import BusinessCard from '@/components/BusinessCard'

export default function RuangUsaha() {
  const businesses = [
    {
      id: 1,
      name: "Travel Umrah & Haji",
      description: "Layanan perjalanan ibadah umrah dan haji yang profesional dan terpercaya",
      icon: "✈️",
      color: "bg-blue-50"
    },
    {
      id: 2,
      name: "Percetakan",
      description: "Layanan percetakan berkualitas untuk kebutuhan bisnis dan personal",
      icon: "🖨️",
      color: "bg-orange-50"
    },
    {
      id: 3,
      name: "Makan & Minuman",
      description: "Catering dan produk makanan minuman halal berkualitas",
      icon: "🍽️",
      color: "bg-red-50"
    },
    {
      id: 4,
      name: "Properti",
      description: "Penawaran properti terpilih di lokasi strategis",
      icon: "🏠",
      color: "bg-green-50"
    }
  ]

  return (
    <>
      <Head>
        <title>Ruang Usaha - Masjid Jami' Al Barkah</title>
      </Head>
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-masjid-green mb-4 text-center">Ruang Usaha Masjid</h1>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Unit-unit usaha masjid yang halal, profesional, dan berkelanjutan untuk pemberdayaan ekonomi umat
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {businesses.map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>

          {/* Komitmen */}
          <div className="bg-white rounded-lg shadow-md p-8 mt-12">
            <h2 className="text-2xl font-bold text-masjid-green mb-6">Komitmen Kami</h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex gap-3">
                <span className="text-masjid-gold">✓</span>
                <span>Menjalankan bisnis dengan prinsip halal dan berkah</span>
              </li>
              <li className="flex gap-3">
                <span className="text-masjid-gold">✓</span>
                <span>Memberikan layanan profesional dan memuaskan</span>
              </li>
              <li className="flex gap-3">
                <span className="text-masjid-gold">✓</span>
                <span>Berkelanjutan untuk kemakmuran masjid</span>
              </li>
              <li className="flex gap-3">
                <span className="text-masjid-gold">✓</span>
                <span>Transparan dan akuntabel dalam pengelolaan</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}
