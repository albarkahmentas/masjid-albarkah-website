export default function BusinessCard({ business }) {
  return (
    <div className={`${business.color} rounded-lg shadow-md p-6 hover:shadow-lg transition border-l-4 border-masjid-green`}>
      <div className="text-5xl mb-4">{business.icon}</div>
      <h3 className="text-xl font-bold text-masjid-green mb-2">{business.name}</h3>
      <p className="text-gray-700">{business.description}</p>
      <button className="mt-4 text-masjid-green font-bold hover:underline">
        Pelajari Lebih Lanjut →
      </button>
    </div>
  )
}
