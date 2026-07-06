import Head from 'next/head'
import ActivityCard from '@/components/ActivityCard'

export default function Kegiatan() {
  const activities = [
    {
      id: 1,
      title: "Sholat Berjamaah",
      description: "Sholat lima waktu berjamaah dengan penuh khusyuk dan tertib",
      icon: "🕌"
    },
    {
      id: 2,
      title: "Tarawih dan Witir",
      description: "Program ibadah malam di bulan Ramadan",
      icon: "🌙"
    },
    {
      id: 3,
      title: "Kajian Rutin",
      description: "Pengajian setiap hari untuk meningkatkan pemahaman Islam",
      icon: "📚"
    },
    {
      id: 4,
      title: "TPA/Sekolah Al-Qur'an",
      description: "Pendidikan Al-Qur'an untuk anak-anak",
      icon: "✏️"
    },
    {
      id: 5,
      title: "Pengajian Ibu-ibu",
      description: "Program khusus untuk pemberdayaan kaum perempuan",
      icon: "👩‍🏫"
    },
    {
      id: 6,
      title: "Kegiatan Sosial",
      description: "Santunan, bakti sosial, dan kepedulian masyarakat",
      icon: "🤝"
    }
  ]

  return (
    <>
      <Head>
        <title>Kegiatan - Masjid Jami' Al Barkah</title>
      </Head>
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-masjid-green mb-12 text-center">Kegiatan Masjid</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
