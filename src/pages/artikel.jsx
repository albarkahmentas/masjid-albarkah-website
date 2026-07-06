import Head from 'next/head'
import ArticleCard from '@/components/ArticleCard'

export default function Artikel() {
  const articles = [
    {
      id: 1,
      title: "Pentingnya Memakmurkan Masjid",
      excerpt: "Masjid bukan hanya tempat ibadah, tetapi juga pusat dakwah dan pendidikan umat Islam...",
      date: "2024-01-15",
      author: "Admin",
      category: "Motivasi"
    },
    {
      id: 2,
      title: "Tips Memaksimalkan Zakat Anda",
      excerpt: "Zakat adalah salah satu rukun Islam yang penting. Bagaimana cara menghitung dan menyalurkan dengan tepat...",
      date: "2024-01-10",
      author: "Admin",
      category: "Zakat"
    },
    {
      id: 3,
      title: "Program Pemberdayaan Ekonomi Umat",
      excerpt: "Masjid Al Barkah telah meluncurkan program untuk mendukung usaha UMKM di lingkungan sekitar...",
      date: "2024-01-05",
      author: "Admin",
      category: "Usaha"
    }
  ]

  return (
    <>
      <Head>
        <title>Artikel - Masjid Jami' Al Barkah</title>
      </Head>
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-masjid-green mb-12 text-center">Artikel & Berita</h1>
          
          <div className="space-y-6">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
