import Head from 'next/head'
import ContactForm from '@/components/ContactForm'

export default function Kontak() {
  return (
    <>
      <Head>
        <title>Kontak - Masjid Jami' Al Barkah</title>
      </Head>
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-masjid-green mb-12 text-center">Hubungi Kami</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div>
              <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-masjid-green mb-2">📍 Alamat</h3>
                  <p className="text-gray-700">Jl. Menteng Atas Selatan III Rt.01 Rw.13<br />Kelurahan Menteng Atas<br />Kecamatan Setiabudi<br />Jakarta Selatan</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-bold text-masjid-green mb-2">📞 Telepon/WhatsApp</h3>
                  <p className="text-gray-700"><a href="tel:+6285163668881" className="text-blue-600 hover:underline">+62 851-6366-8881</a></p>
                </div>
                
                <div>
                  <h3 className="text-lg font-bold text-masjid-green mb-2">📧 Email</h3>
                  <p className="text-gray-700"><a href="mailto:masjidalbarkahmentas@gmail.com" className="text-blue-600 hover:underline">masjidalbarkahmentas@gmail.com</a></p>
                </div>
                
                <div>
                  <h3 className="text-lg font-bold text-masjid-green mb-2">👔 Ketua DKM</h3>
                  <p className="text-gray-700">Drs. Ojat Sojat</p>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <ContactForm />
          </div>
          
          {/* Map */}
          <div className="mt-12 bg-white rounded-lg shadow-md overflow-hidden">
            <iframe
              width="100%"
              height="400"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.404234968929!2d106.8008!3d-6.2305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f7d1d1d1d1d1%3A0x1d1d1d1d1d1d1d1d!2sMasjid%20Jami%20Al%20Barkah!5e0!3m2!1sid!2sid!4v1234567890"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </>
  )
}
