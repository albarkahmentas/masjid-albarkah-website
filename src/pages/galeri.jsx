import Head from 'next/head'
import GallerySection from '@/components/GallerySection'

export default function Galeri() {
  return (
    <>
      <Head>
        <title>Galeri - Masjid Jami' Al Barkah</title>
      </Head>
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-masjid-green mb-12 text-center">Galeri Kegiatan</h1>
          
          <GallerySection />
          
          <div className="mt-12 text-center">
            <p className="text-gray-600">Galeri foto dan video akan segera diisi dengan dokumentasi kegiatan masjid</p>
          </div>
        </div>
      </div>
    </>
  )
}
