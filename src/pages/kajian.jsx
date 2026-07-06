import Head from 'next/head'
import StudyScheduleCard from '@/components/StudyScheduleCard'

export default function Kajian() {
  const studies = [
    {
      id: 1,
      day: "Senin",
      time: "19:30 - 20:30",
      title: "Kajian Tafsir Al-Qur'an",
      instructor: "Ustadz Ahmad",
      location: "Ruang Utama"
    },
    {
      id: 2,
      day: "Selasa",
      time: "19:00 - 20:00",
      title: "Fiqih Praktis",
      instructor: "Ustadz Mahmud",
      location: "Ruang Pembelajaran"
    },
    {
      id: 3,
      day: "Rabu",
      time: "19:30 - 20:30",
      title: "Hadits Pilihan",
      instructor: "Ustadz Ridho",
      location: "Ruang Utama"
    },
    {
      id: 4,
      day: "Kamis",
      time: "19:00 - 20:00",
      title: "Akidah Islamiyah",
      instructor: "Ustadz Hendra",
      location: "Ruang Pembelajaran"
    },
    {
      id: 5,
      day: "Jumat",
      time: "11:30 - 12:30",
      title: "Khutbah Jumat",
      instructor: "Khotib Jumat",
      location: "Ruang Utama"
    },
    {
      id: 6,
      day: "Minggu",
      time: "08:00 - 09:00",
      title: "Pendidikan Anak",
      instructor: "Tim Pengajar",
      location: "Ruang TPA"
    }
  ]

  return (
    <>
      <Head>
        <title>Kajian Agama - Masjid Jami' Al Barkah</title>
      </Head>
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-masjid-green mb-12 text-center">Jadwal Kajian Agama</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {studies.map((study) => (
              <StudyScheduleCard key={study.id} study={study} />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
