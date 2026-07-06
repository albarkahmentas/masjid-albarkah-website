import Link from 'next/link'
import { FaFacebook, FaTwitter, FaInstagram, FaWhatsapp } from 'react-icons/fa'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-masjid-green text-white mt-12">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4">Tentang Kami</h3>
            <p className="text-sm opacity-90">Masjid Jami' Al Barkah Menteng Atas adalah pusat ibadah, dakwah, dan pemberdayaan ekonomi umat yang berlandaskan Al-Qur'an dan As-Sunnah.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Menu Cepat</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:underline">Beranda</Link></li>
              <li><Link href="/profil" className="hover:underline">Profil</Link></li>
              <li><Link href="/kegiatan" className="hover:underline">Kegiatan</Link></li>
              <li><Link href="/kajian" className="hover:underline">Kajian</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4">Layanan</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/ruang-usaha" className="hover:underline">Ruang Usaha</Link>
              <li><Link href="/ziswaf" className="hover:underline">ZISWAF</Link></li>
              <li><Link href="/jadwal-sholat" className="hover:underline">Jadwal Sholat</Link></li>
              <li><Link href="/kontak" className="hover:underline">Kontak</Link></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-bold mb-4">Ikuti Kami</h3>
            <div className="flex gap-4 text-2xl">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-masjid-gold transition">
                <FaFacebook />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-masjid-gold transition">
                <FaTwitter />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-masjid-gold transition">
                <FaInstagram />
              </a>
              <a href="https://wa.me/6285163668881" target="_blank" rel="noopener noreferrer" className="hover:text-masjid-gold transition">
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white opacity-30 pt-8">
          <p className="text-center text-sm opacity-90">
            © {currentYear} Masjid Jami' Al Barkah Menteng Atas. Semua Hak Dilindungi. | Dibuat dengan ❤️ untuk kemakmuran masjid
          </p>
        </div>
      </div>
    </footer>
  )
}
