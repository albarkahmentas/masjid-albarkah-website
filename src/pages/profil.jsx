import Head from 'next/head'
import ProfileCard from '@/components/ProfileCard'

export default function Profil() {
  const vision = "Menjadi masjid yang makmur, profesional, dan berdaya, sebagai pusat ibadah, dakwah, pendidikan, pelayanan sosial, serta pemberdayaan ekonomi umat yang berlandaskan Al-Qur'an dan As-Sunnah."
  
  const missions = [
    "Memakmurkan masjid melalui penyelenggaraan ibadah yang khusyuk, tertib, dan sesuai dengan tuntunan Al-Qur'an dan As-Sunnah.",
    "Meningkatkan kualitas keimanan dan ketakwaan umat melalui kajian Islam, dakwah, pendidikan Al-Qur'an, serta pembinaan generasi muda.",
    "Mengembangkan pelayanan sosial dan kemanusiaan melalui pengelolaan zakat, infak, sedekah, wakaf (ZISWAF), santunan, serta kegiatan kepedulian kepada masyarakat.",
    "Mendorong kemandirian ekonomi umat melalui pengembangan unit usaha masjid seperti travel umrah, percetakan, dan usaha produktif lainnya yang halal, profesional, dan berkelanjutan.",
    "Mewujudkan tata kelola masjid yang amanah, transparan, akuntabel, dan berbasis teknologi informasi untuk meningkatkan pelayanan kepada jamaah.",
    "Membangun kemitraan yang luas dengan pemerintah, lembaga pendidikan, dunia usaha, dan masyarakat dalam rangka memakmurkan masjid dan meningkatkan kesejahteraan umat.",
    "Menjadikan Masjid Jami' Al Barkah sebagai pusat persatuan, ukhuwah Islamiyah, dan pemberdayaan masyarakat tanpa membedakan latar belakang sosial maupun ekonomi."
  ]

  return (
    <>
      <Head>
        <title>Profil - Masjid Jami' Al Barkah</title>
        <meta name="description" content="Profil Masjid Jami' Al Barkah Menteng Atas" />
      </Head>
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-masjid-green mb-8">Profil Masjid</h1>
          
          {/* Ketua DKM */}
          <ProfileCard title="Ketua DKM" content="Drs. Ojat Sojat" />
          
          {/* Visi */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-6">
            <h2 className="text-2xl font-bold text-masjid-green mb-4">Visi</h2>
            <p className="text-gray-700 leading-relaxed">{vision}</p>
          </div>
          
          {/* Misi */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-masjid-green mb-6">Misi</h2>
            <ul className="space-y-4">
              {missions.map((mission, index) => (
                <li key={index} className="flex gap-4">
                  <span className="text-masjid-gold font-bold text-lg flex-shrink-0">{index + 1}.</span>
                  <p className="text-gray-700 leading-relaxed">{mission}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}
