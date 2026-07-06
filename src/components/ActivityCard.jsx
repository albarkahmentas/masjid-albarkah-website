export default function ActivityCard({ activity }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <div className="text-4xl mb-4">{activity.icon}</div>
      <h3 className="text-xl font-bold text-masjid-green mb-2">{activity.title}</h3>
      <p className="text-gray-600">{activity.description}</p>
    </div>
  )
}
