import Head from 'next/head'
import HeroSection from '@/components/HeroSection'
import HighlightSection from '@/components/HighlightSection'
import NewsSection from '@/components/NewsSection'

export default function Home() {
  return (
    <>
      <Head>
        <title>Masjid Jami' Al Barkah Menteng Atas</title>
        <meta name="description" content="Website resmi Masjid Jami' Al Barkah Menteng Atas" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main>
        <HeroSection />
        <HighlightSection />
        <NewsSection />
      </main>
    </>
  )
}
