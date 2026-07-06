import { useState } from 'react'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Contact form submitted:', formData)
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      <h2 className="text-2xl font-bold text-masjid-green mb-6">Kirim Pesan</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 font-bold mb-2">Nama Lengkap</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-masjid-green"
            placeholder="Nama Anda"
          />
        </div>
        
        <div>
          <label className="block text-gray-700 font-bold mb-2">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-masjid-green"
            placeholder="Email Anda"
          />
        </div>
        
        <div>
          <label className="block text-gray-700 font-bold mb-2">Subjek</label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-masjid-green"
            placeholder="Subjek pesan"
          />
        </div>
        
        <div>
          <label className="block text-gray-700 font-bold mb-2">Pesan</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-masjid-green"
            rows="5"
            placeholder="Tuliskan pesan Anda di sini..."
          />
        </div>
        
        <button
          type="submit"
          className="w-full bg-masjid-green text-white font-bold py-3 rounded-lg hover:bg-green-700 transition"
        >
          Kirim Pesan
        </button>
      </form>
    </div>
  )
}
