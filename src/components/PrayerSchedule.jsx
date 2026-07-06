import { useState, useEffect } from 'react'

export default function PrayerSchedule() {
  const [prayers, setPrayers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPrayerTimes = async () => {
      try {
        const response = await fetch(
          'https://api.aladhan.com/v1/timingsByCity?city=Jakarta&country=Indonesia&method=2'
        )
        const data = await response.json()
        const timings = data.data.timings
        
        setPrayers([
          { name: 'Subuh', time: timings.Fajr },
          { name: 'Dzuhur', time: timings.Dhuhr },
          { name: 'Ashar', time: timings.Asr },
          { name: 'Maghrib', time: timings.Maghrib },
          { name: 'Isya', time: timings.Isha }
        ])
      } catch (error) {
        console.error('Error fetching prayer times:', error)
        setPrayers([
          { name: 'Subuh', time: '05:00' },
          { name: 'Dzuhur', time: '12:30' },
          { name: 'Ashar', time: '15:45' },
          { name: 'Maghrib', time: '18:15' },
          { name: 'Isya', time: '19:45' }
        ])
      }
      setLoading(false)
    }

    fetchPrayerTimes()
  }, [])

  if (loading) {
    return <div className="text-center py-8">Memuat jadwal sholat...</div>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
      {prayers.map((prayer, index) => (
        <div key={index} className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition">
          <h3 className="text-lg font-bold text-masjid-green mb-2">{prayer.name}</h3>
          <p className="text-3xl font-bold text-masjid-gold">{prayer.time}</p>
        </div>
      ))}
    </div>
  )
}
