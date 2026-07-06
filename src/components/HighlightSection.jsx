export default function HighlightSection() {
  const highlights = [
    {
      icon: '📚',
      title: 'Kajian Rutin',
      description: 'Program pengajian Islam setiap hari untuk meningkatkan pemahaman umat'
    },
    {
      icon: '🤝',
      title: 'Kegiatan Sosial',
      description: 'Santunan, bakti sosial, dan kepedulian terhadap masyarakat sekitar'
    },
    {
      icon: '💼',
      title: 'Usaha Masjid',
      description: 'Unit bisnis halal untuk pemberdayaan ekonomi umat'
    },
    {
      icon: '👨‍👩‍👧‍👦',
      title: 'Pendidikan Anak',
      description: 'Program TPA dan pendidikan Al-Qur'an untuk generasi muda'
    }
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-masjid-green text-center mb-12">Pilar Layanan Kami</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => (
            <div key={index} className="bg-masjid-light rounded-lg p-6 text-center hover:shadow-lg transition">
              <div className="text-4xl mb-4">{highlight.icon}</div>
              <h3 className="text-lg font-bold text-masjid-green mb-2">{highlight.title}</h3>
              <p className="text-gray-600 text-sm">{highlight.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
