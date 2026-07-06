export default function StudyScheduleCard({ study }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-masjid-green">{study.title}</h3>
          <p className="text-masjid-gold font-semibold">{study.day}</p>
        </div>
        <span className="bg-masjid-light text-masjid-green px-3 py-1 rounded text-sm font-bold">{study.time}</span>
      </div>
      <div className="space-y-2 text-sm text-gray-600">
        <p><strong>Pengajar:</strong> {study.instructor}</p>
        <p><strong>Lokasi:</strong> {study.location}</p>
      </div>
    </div>
  )
}
