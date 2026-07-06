import Head from 'next/head'
import PrayerSchedule from '@/components/PrayerSchedule'

export default function JadwalSholat() {
  return (
    <>
      <Head>
        <title>Jadwal Sholat - Masjid Jami' Al Barkah</title>
      </Head>
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-masjid-green mb-4 text-center">Jadwal Sholat</h1>
          <p className="text-center text-gray-600 mb-12">Jakarta Selatan</p>
          
          <PrayerSchedule />
        </div>
      </div>
    </>
  )
}
