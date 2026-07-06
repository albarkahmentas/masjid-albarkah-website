import Link from 'next/link'
import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { label: 'Beranda', href: '/' },
    { label: 'Profil', href: '/profil' },
    { label: 'Kegiatan', href: '/kegiatan' },
    { label: 'Kajian', href: '/kajian' },
    { label: 'Ruang Usaha', href: '/ruang-usaha' },
    { label: 'ZISWAF', href: '/ziswaf' },
    { label: 'Galeri', href: '/galeri' },
    { label: 'Artikel', href: '/artikel' },
    { label: 'Jadwal Sholat', href: '/jadwal-sholat' },
    { label: 'Kontak', href: '/kontak' },
  ]

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="text-2xl">🕌</div>
            <div>
              <h1 className="text-lg font-bold text-masjid-green">Al Barkah</h1>
              <p className="text-xs text-masjid-gold">Menteng Atas</p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex gap-6">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-masjid-green transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-masjid-green text-2xl"
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <nav className="lg:hidden mt-4 flex flex-col gap-3 border-t pt-4">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-masjid-green transition-colors font-medium py-2"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
