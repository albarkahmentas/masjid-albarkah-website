import Head from 'next/head'
import DonationForm from '@/components/DonationForm'

export default function ZISWAF() {
  return (
    <>
      <Head>
        <title>ZISWAF - Masjid Jami' Al Barkah</title>
      </Head>
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-masjid-green mb-4 text-center">Zakat, Infaq, Sedekah, Wakaf</h1>
          <p className="text-center text-gray-600 mb-12">Setiap kontribusi Anda adalah amal jariyah untuk kemakmuran masjid dan kesejahteraan umat</p>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {/* Zakat Card */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-masjid-green">
              <h3 className="text-2xl font-bold text-masjid-green mb-2">Zakat</h3>
              <p className="text-gray-600 mb-4">Kewajiban agama untuk membersihkan harta</p>
              <p className="text-sm text-gray-500">Hitung zakat Anda dan salurkan melalui masjid</p>
            </div>
            
            {/* Infaq Card */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-masjid-gold">
              <h3 className="text-2xl font-bold text-masjid-gold mb-2">Infaq</h3>
              <p className="text-gray-600 mb-4">Sedekah sukarela tanpa batasan nominal</p>
              <p className="text-sm text-gray-500">Berkontribusi sesuai kemampuan Anda</p>
            </div>
            
            {/* Sedekah Card */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
              <h3 className="text-2xl font-bold text-blue-600 mb-2">Sedekah</h3>
              <p className="text-gray-600 mb-4">Amal kebajikan untuk sesama</p>
              <p className="text-sm text-gray-500">Mari berbagi kebaikan bersama</p>
            </div>
          </div>
          
          {/* Donation Form */}
          <DonationForm />
          
          {/* Bank Info */}
          <div className="bg-white rounded-lg shadow-md p-8 mt-12">
            <h2 className="text-2xl font-bold text-masjid-green mb-6">Rekening Bank</h2>
            <p className="text-gray-600 mb-4">Anda juga bisa menyumbang melalui rekening bank berikut:</p>
            <div className="bg-gray-50 p-4 rounded border border-gray-200">
              <p className="font-semibold text-gray-800">Bank BRI</p>
              <p className="text-gray-600">Nomor Rekening: [Nomor Akan Ditambahkan]</p>
              <p className="text-gray-600">Atas Nama: Yayasan Masjid Al Barkah</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
