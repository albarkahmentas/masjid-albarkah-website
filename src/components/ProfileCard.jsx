export default function ProfileCard({ title, content }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-8 mb-6 border-l-4 border-masjid-gold">
      <h2 className="text-2xl font-bold text-masjid-green mb-2">{title}</h2>
      <p className="text-lg text-gray-700">{content}</p>
    </div>
  )
}
