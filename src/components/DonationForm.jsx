import { useState } from 'react'

export default function DonationForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    amount: '',
    type: 'infaq',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Terima kasih atas donasi Anda!')
    setFormData({ name: '', phone: '', amount: '', type: 'infaq', message: '' })
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-8 mb-12">
      <h2 className="text-2xl font-bold text-masjid-green mb-6">Formulir Donasi</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            <label className="block text-gray-700 font-bold mb-2">Nomor WhatsApp</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-masjid-green"
              placeholder="+62 8..."
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-bold mb-2">Jumlah Donasi</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-masjid-green"
              placeholder="Rp"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 font-bold mb-2">Jenis Donasi</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-masjid-green"
            >
              <option value="zakat">Zakat</option>
              <option value="infaq">Infaq</option>
              <option value="sedekah">Sedekah</option>
              <option value="wakaf">Wakaf</option>
            </select>
          </div>
        </div>
        
        <div>
          <label className="block text-gray-700 font-bold mb-2">Pesan (Opsional)</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-masjid-green"
            rows="4"
            placeholder="Tuliskan pesan atau doa Anda..."
          />
        </div>
        
        <button
          type="submit"
          className="w-full bg-masjid-green text-white font-bold py-3 rounded-lg hover:bg-green-700 transition"
        >
          Kirim Donasi
        </button>
      </form>
    </div>
  )
}
