import React, { useState } from 'react';
import { Mail, Phone, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Pesan terkirim!');
  };

  const handleWhatsAppClick = () => {
    const phone = '6282339028734';
    const message = encodeURIComponent('Halo, saya ingin menghubungi Anda.');
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  const handleGmailClick = () => {
    const email = '2400016091@webmail.uad.ac.id';
    const subject = encodeURIComponent('Pesan dari Portfolio');
    const body = encodeURIComponent('Halo, saya ingin menghubungi Anda.');
    window.open(`mailto:${email}?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Hubungi Saya
          </h1>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Informasi Kontak</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4" onClick={handleGmailClick}>
                <Mail className="text-cyan-600" size={24} />
                <div>
                  <h3 className="font-semibold text-gray-800">Email</h3>
                  <p className="text-gray-600 hover:scale-105 transition cursor-pointer">2400016091@webmail.uad.ac.id</p>
                </div>
              </div>
              <div className="flex items-start gap-4 cursor-pointer" onClick={handleWhatsAppClick}>
                <Phone className="text-cyan-600" size={24} />
                <div>
                  <h3 className="font-semibold text-gray-800">Telepon</h3>
                  <p className="text-gray-600 hover:scale-105 transition cursor-pointer">+62 823-3902-8734</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Kirim Pesan</h2>
            <div className="space-y-6">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Nama Lengkap"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Pesan"
                rows="5"
                className="w-full px-4 py-3 border rounded-lg"
              ></textarea>
              <button
                onClick={handleWhatsAppClick}
                className="w-full bg-cyan-500 text-white py-3 rounded-lg hover:bg-cyan-600 flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Kirim via WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;