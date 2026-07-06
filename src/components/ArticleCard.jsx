export default function ArticleCard({ article }) {
  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition flex flex-col md:flex-row">
      <div className="bg-gradient-to-r from-masjid-green to-masjid-gold h-40 md:h-auto md:w-40 flex-shrink-0"></div>
      
      <div className="p-6 flex-grow">
        <div className="flex gap-2 mb-3">
          <span className="text-xs bg-masjid-light text-masjid-green px-3 py-1 rounded font-bold">
            {article.category}
          </span>
          <span className="text-xs text-gray-500">{article.date}</span>
        </div>
        
        <h3 className="text-xl font-bold text-masjid-green mb-2">{article.title}</h3>
        <p className="text-gray-600 mb-4">{article.excerpt}</p>
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">Oleh: {article.author}</span>
          <button className="text-masjid-green font-bold hover:underline">
            Baca Selengkapnya →
          </button>
        </div>
      </div>
    </article>
  )
}
