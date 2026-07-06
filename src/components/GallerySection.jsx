export default function GallerySection() {
  const images = [
    { id: 1, title: 'Masjid Al Barkah Eksterior', placeholder: '🕌' },
    { id: 2, title: 'Kegiatan Pengajian', placeholder: '📚' },
    { id: 3, title: 'Program Sosial', placeholder: '🤝' },
    { id: 4, title: 'Kegiatan Ramadan', placeholder: '🌙' },
    { id: 5, title: 'Acara Khusus', placeholder: '🎉' },
    { id: 6, title: 'Dokumentasi Lainnya', placeholder: '📷' }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {images.map((image) => (
        <div key={image.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
          <div className="h-64 bg-gradient-to-r from-masjid-green to-masjid-gold flex items-center justify-center text-8xl">
            {image.placeholder}
          </div>
          <div className="p-4">
            <p className="text-center font-bold text-gray-700">{image.title}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
