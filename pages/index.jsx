import React, { useState, useEffect } from 'react'

const Home = () => {
  const [view, setView] = useState('home') // home, detail, admin, admin-login
  const [selectedStadium, setSelectedStadium] = useState(null)
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false)
  const [adminLogin, setAdminLogin] = useState({ username: '', password: '' })
  const [bookingForm, setBookingForm] = useState({ name: '', phone: '', date: '', time: '', duration: '' })
  const [stadiums, setStadiums] = useState([])
  const [bookings, setBookings] = useState([])
  const [mounted, setMounted] = useState(false)
  const [editStadium, setEditStadium] = useState(null)
  const [newStadium, setNewStadium] = useState({ name: '', location: '', price: '', category: '', image: '', description: '', availableSlots: [] })

  useEffect(() => {
    setMounted(true)
    const STADIUM_DATA_VERSION = '5'
    const savedStadiums = localStorage.getItem('stadium-booking-stadiums')
    const savedVersion = localStorage.getItem('stadium-booking-version')
    const savedBookings = localStorage.getItem('stadium-booking-bookings')
    
    if (savedStadiums && savedVersion === STADIUM_DATA_VERSION) {
      setStadiums(JSON.parse(savedStadiums))
    } else {
      const defaultStadiums = [
        { id: 1, name: 'Milliy Stadium', location: 'Yangihayot', price: 800000, category: 'Professional', image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=740&q=80', description: 'Professional football stadium with modern facilities, FIFA-standard pitch', availableSlots: ['09:00', '11:00', '14:00', '16:00', '18:00', '20:00'] },
        { id: 2, name: 'Bunyodkor Stadium', location: 'Chilonzor', price: 600000, category: 'Standard', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=740&q=80', description: 'Standard stadium suitable for training and matches, good lighting', availableSlots: ['08:00', '10:00', '12:00', '15:00', '17:00', '19:00'] },
        { id: 3, name: 'Pakhtakor Stadium', location: 'Yunusobod', price: 750000, category: 'Professional', image: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=740&q=80', description: 'Professional stadium with excellent lighting and locker rooms', availableSlots: ['09:00', '11:00', '13:00', '16:00', '18:00', '21:00'] },
        { id: 4, name: 'Lokomotiv Stadium', location: 'Sergeli', price: 500000, category: 'Standard', image: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=740&q=80', description: 'Budget-friendly stadium for amateur matches, basic facilities', availableSlots: ['07:00', '09:00', '11:00', '14:00', '16:00', '18:00'] },
        { id: 5, name: 'Qarshi Stadium', location: 'Yangihayot', price: 1200000, category: 'Premium', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Nasaf_stadium.jpg/330px-Nasaf_stadium.jpg', description: 'Premium stadium with VIP facilities, restaurant, and parking', availableSlots: ['10:00', '12:00', '15:00', '17:00', '19:00', '21:00'] },
        { id: 6, name: 'Navruz Stadium', location: 'Chilonzor', price: 350000, category: 'Basic', image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=740&q=80', description: 'Basic stadium for casual games, simple but well-maintained', availableSlots: ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'] },
        { id: 7, name: 'Olimpik Stadium', location: 'Yunusobod', price: 900000, category: 'Professional', image: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=740&q=80', description: 'Olympic-standard stadium with track and field facilities', availableSlots: ['09:00', '11:00', '14:00', '16:00', '18:00', '20:00'] },
        { id: 8, name: 'Istiqlol Stadium', location: 'Mirzo Ulugbek', price: 550000, category: 'Standard', image: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=740&q=80', description: 'Well-maintained stadium in central location, easy access', availableSlots: ['08:00', '10:00', '13:00', '15:00', '17:00', '19:00'] },
        { id: 9, name: 'Spartak Stadium', location: 'Uchtepa', price: 300000, category: 'Basic', image: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=740&q=80', description: 'Affordable stadium for local teams, community-focused', availableSlots: ['07:00', '09:00', '11:00', '13:00', '15:00', '17:00'] },
        { id: 10, name: 'Dinamo Stadium', location: 'Bektemir', price: 450000, category: 'Standard', image: 'https://images.unsplash.com/photo-1552318965-6e6be7484ada?w=740&q=80', description: 'Classic stadium with traditional design, historic venue', availableSlots: ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'] },
        { id: 11, name: 'Neftchi Stadium', location: 'Yashnobod', price: 650000, category: 'Professional', image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=740&q=80', description: 'Professional stadium with modern amenities and training center', availableSlots: ['09:00', '11:00', '14:00', '16:00', '18:00', '20:00'] },
        { id: 12, name: 'Soxul Stadium', location: 'Chilonzor', price: 320000, category: 'Basic', image: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?w=740&q=80', description: 'Great for training sessions, night lighting available', availableSlots: ['07:00', '09:00', '11:00', '13:00', '15:00', '17:00'] }
      ]
      setStadiums(defaultStadiums)
      localStorage.setItem('stadium-booking-stadiums', JSON.stringify(defaultStadiums))
      localStorage.setItem('stadium-booking-version', STADIUM_DATA_VERSION)
    }
    
    if (savedBookings) {
      setBookings(JSON.parse(savedBookings))
    }
  }, [])

  const handleAdminLogin = (e) => {
    e.preventDefault()
    // Simple hardcoded login (in production, use real authentication)
    if (adminLogin.username === 'Xurshid' && adminLogin.password === '3003') {
      setIsAdminLoggedIn(true)
      setView('admin')
    } else {
      alert('Noto\'g\'ri login yoki parol!')
    }
  }

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false)
    setAdminLogin({ username: '', password: '' })
    setView('home')
  }

  const handleBookingSubmit = (e) => {
    e.preventDefault()
    const newBooking = {
      id: Date.now(),
      stadiumId: selectedStadium.id,
      stadiumName: selectedStadium.name,
      ...bookingForm,
      status: 'pending',
      createdAt: new Date().toISOString()
    }
    const updatedBookings = [newBooking, ...bookings]
    setBookings(updatedBookings)
    localStorage.setItem('stadium-booking-bookings', JSON.stringify(updatedBookings))
    alert('Bron so\'rovi yuborildi! Admin tasdiqlashini kutishingiz kerak.')
    setBookingForm({ name: '', phone: '', date: '', time: '', duration: '' })
    setView('home')
  }

  const handleBookingStatus = (bookingId, newStatus) => {
    const updatedBookings = bookings.map(b => 
      b.id === bookingId ? { ...b, status: newStatus } : b
    )
    setBookings(updatedBookings)
    localStorage.setItem('stadium-booking-bookings', JSON.stringify(updatedBookings))
  }

  const handleDeleteBooking = (bookingId) => {
    if (confirm('Haqiqatan ham bu bron so\'rovini o\'chirmoqchimisiz?')) {
      const updatedBookings = bookings.filter(b => b.id !== bookingId)
      setBookings(updatedBookings)
      localStorage.setItem('stadium-booking-bookings', JSON.stringify(updatedBookings))
      alert('Bron so\'rovi o\'chirildi!')
    }
  }

  const handleAddStadium = (e) => {
    e.preventDefault()
    const stadiumToAdd = {
      ...newStadium,
      id: Date.now(),
      price: parseInt(newStadium.price),
      availableSlots: newStadium.availableSlots.length > 0 ? newStadium.availableSlots : ['09:00', '11:00', '14:00', '16:00', '18:00', '20:00']
    }
    const updatedStadiums = [...stadiums, stadiumToAdd]
    setStadiums(updatedStadiums)
    localStorage.setItem('stadium-booking-stadiums', JSON.stringify(updatedStadiums))
    setNewStadium({ name: '', location: '', price: '', category: '', image: '', description: '', availableSlots: [] })
    alert('Stadium qo\'shildi!')
  }

  const handleEditStadium = (stadium) => {
    setEditStadium(stadium)
    setNewStadium({ ...stadium })
  }

  const handleUpdateStadium = (e) => {
    e.preventDefault()
    const updatedStadiums = stadiums.map(s => 
      s.id === editStadium.id ? { ...newStadium, id: editStadium.id, price: parseInt(newStadium.price) } : s
    )
    setStadiums(updatedStadiums)
    localStorage.setItem('stadium-booking-stadiums', JSON.stringify(updatedStadiums))
    setEditStadium(null)
    setNewStadium({ name: '', location: '', price: '', category: '', image: '', description: '', availableSlots: [] })
    alert('Stadium yangilandi!')
  }

  const handleDeleteStadium = (stadiumId) => {
    if (confirm('Haqiqatan ham bu stadionni o\'chirmoqchimisiz?')) {
      const updatedStadiums = stadiums.filter(s => s.id !== stadiumId)
      setStadiums(updatedStadiums)
      localStorage.setItem('stadium-booking-stadiums', JSON.stringify(updatedStadiums))
      alert('Stadium o\'chirildi!')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-emerald-50 relative overflow-hidden animate-gradient-shift">
      {!mounted && (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-2xl text-gray-700">Yuklanmoqda...</div>
        </div>
      )}
      
      {mounted && (
        <>
          {/* Navigation */}
          <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <div 
                  className="flex items-center gap-2 cursor-pointer group"
                  onClick={() => setView('home')}
                >
                  <span className="text-3xl group-hover:scale-110 transition duration-300">⚽</span>
                  <span className="text-2xl font-bold text-green-600 group-hover:text-green-700 transition duration-300">StadiumBook</span>
                </div>
                <div className="hidden md:flex items-center space-x-8">
                  <button 
                    onClick={() => setView('home')}
                    className={`transition duration-300 ${view === 'home' ? 'text-green-600 font-semibold' : 'text-gray-600 hover:text-green-600 hover:scale-105'}`}
                  >
                    Bosh sahifa
                  </button>
                  <button 
                    onClick={() => isAdminLoggedIn ? setView('admin') : setView('admin-login')}
                    className={`transition duration-300 ${view === 'admin' || view === 'admin-login' ? 'text-green-600 font-semibold' : 'text-gray-600 hover:text-green-600 hover:scale-105'}`}
                  >
                    Admin panel
                  </button>
                </div>
              </div>
            </div>
          </nav>

          {/* Main Content */}
          <main className="pt-20">
            {/* Home View - Stadium Listings */}
            {view === 'home' && (
              <>
                <section className="py-20 px-4 sm:px-6 lg:px-8">
                  <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12 animate-slide-up">
                      <h1 className="text-5xl sm:text-6xl font-bold mb-6 text-gray-900 animate-fade-in">
                        Futbol Stadionlari
                      </h1>
                      <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        Eng yaxshi futbol stadionlarini bron qiling va o'yingizni boshlang
                      </p>
                    </div>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {stadiums.map((stadium, index) => {
                        const isLeft = (index % 4) < 2
                        return (
                        <div 
                          key={stadium.id}
                          onClick={() => {
                            setSelectedStadium(stadium)
                            setView('detail')
                          }}
                          className={`bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-md hover:border-green-500 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 cursor-pointer group ${isLeft ? 'animate-slide-left' : 'animate-slide-right'}`}
                          style={{ animationDelay: `${index * 200}ms` }}
                        >
                          <div className="relative h-48 overflow-hidden">
                            <img 
                              src={stadium.image} 
                              alt={stadium.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-in-out"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold transform group-hover:scale-110 transition duration-300 ${
                              stadium.category === 'Premium' ? 'bg-yellow-500 text-black' :
                              stadium.category === 'Professional' ? 'bg-green-600 text-white' :
                              stadium.category === 'Standard' ? 'bg-blue-600 text-white' :
                              'bg-gray-600 text-white'
                            }`}>
                              {stadium.category}
                            </span>
                          </div>
                          <div className="p-5">
                            <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-green-600 transition duration-300">{stadium.name}</h3>
                            <p className="text-gray-500 mb-3 flex items-center gap-2">
                              <span>📍</span>
                              {stadium.location}
                            </p>
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-green-600 font-bold text-lg">{stadium.price.toLocaleString()} so'm/soat</span>
                            </div>
                            <p className="text-gray-500 text-sm line-clamp-2">{stadium.description}</p>
                          </div>
                        </div>
                        )
                      })}
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* Detail View - Stadium Details and Booking */}
            {view === 'detail' && selectedStadium && (
              <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                  <button 
                    onClick={() => setView('home')}
                    className="mb-6 px-6 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition btn-hover-effect"
                  >
                    ← Orqaga
                  </button>
                  
                  <div className="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-lg">
                    <div className="relative h-80">
                      <img 
                        src={selectedStadium.image} 
                        alt={selectedStadium.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 right-0 p-8">
                        <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4 ${
                          selectedStadium.category === 'Premium' ? 'bg-yellow-500 text-black' :
                          selectedStadium.category === 'Professional' ? 'bg-green-600 text-white' :
                          selectedStadium.category === 'Standard' ? 'bg-blue-600 text-white' :
                          'bg-gray-600 text-white'
                        }`}>
                          {selectedStadium.category}
                        </span>
                        <h1 className="text-4xl font-bold mb-2 text-white">{selectedStadium.name}</h1>
                        <p className="text-gray-200 flex items-center gap-2">
                          <span>📍</span>
                          {selectedStadium.location}
                        </p>
                      </div>
                    </div>
                    <div className="p-8">
                      <div className="grid md:grid-cols-2 gap-8 mb-8">
                        <div>
                          <h3 className="text-xl font-bold mb-4 text-gray-900">Narx</h3>
                          <p className="text-3xl font-bold text-green-600">{selectedStadium.price.toLocaleString()} so'm/soat</p>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-4 text-gray-900">Mavjud vaqtlar</h3>
                          <div className="flex flex-wrap gap-2">
                            {selectedStadium.availableSlots.map((slot, index) => (
                              <span key={index} className="px-3 py-1.5 bg-green-100 text-green-800 border border-green-300 rounded-full text-sm font-medium">
                                {slot}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <p className="text-gray-600 mb-8">{selectedStadium.description}</p>
                    
                    {/* Booking Form */}
                    <div className="border-t border-gray-200 pt-8">
                      <h3 className="text-2xl font-bold mb-6 text-gray-900">Bron qilish</h3>
                      <form onSubmit={handleBookingSubmit} className="space-y-4">
                        <div>
                          <label className="block text-gray-700 mb-2">Ism</label>
                          <input
                            type="text"
                            required
                            value={bookingForm.name}
                            onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 input-focus-effect"
                            placeholder="Ismingiz"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-700 mb-2">Telefon</label>
                          <input
                            type="tel"
                            required
                            value={bookingForm.phone}
                            onChange={(e) => setBookingForm({...bookingForm, phone: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 input-focus-effect"
                            placeholder="+998 90 123 45 67"
                          />
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-gray-700 mb-2">Sana</label>
                            <input
                              type="date"
                              required
                              value={bookingForm.date}
                              onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                              className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 input-focus-effect"
                            />
                          </div>
                          <div>
                            <label className="block text-gray-700 mb-2">Vaqt</label>
                            <select
                              required
                              value={bookingForm.time}
                              onChange={(e) => setBookingForm({...bookingForm, time: e.target.value})}
                              className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 input-focus-effect"
                            >
                              <option value="" className="text-gray-900">Vaqtni tanlang</option>
                              {selectedStadium.availableSlots.map((slot, index) => (
                                <option key={index} value={slot} className="text-gray-900">{slot}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <div>
                          <label className="block text-gray-700 mb-2">Davomiylik (soat)</label>
                          <select
                            required
                            value={bookingForm.duration}
                            onChange={(e) => setBookingForm({...bookingForm, duration: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 input-focus-effect"
                          >
                            <option value="" className="text-gray-900">Davomiylikni tanlang</option>
                            <option value="1" className="text-gray-900">1 soat</option>
                            <option value="2" className="text-gray-900">2 soat</option>
                            <option value="3" className="text-gray-900">3 soat</option>
                            <option value="4" className="text-gray-900">4 soat</option>
                          </select>
                        </div>
                        <button
                          type="submit"
                          className="w-full py-4 rounded-xl font-semibold text-lg bg-green-600 text-white hover:bg-green-700 transition btn-hover-effect animate-scale-in"
                        >
                          Bron qilish
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
                </div>
              </section>
            )}

            {/* Admin Login View */}
            {view === 'admin-login' && (
              <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md mx-auto">
                  <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-lg">
                    <div className="text-center mb-8">
                      <div className="text-6xl mb-4">🔐</div>
                      <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
                    </div>
                    <form onSubmit={handleAdminLogin} className="space-y-4">
                      <div>
                        <label className="block text-gray-700 mb-2">Login</label>
                        <input
                          type="text"
                          required
                          value={adminLogin.username}
                          onChange={(e) => setAdminLogin({...adminLogin, username: e.target.value})}
                          className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                          placeholder="Login"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 mb-2">Parol</label>
                        <input
                          type="password"
                          required
                          value={adminLogin.password}
                          onChange={(e) => setAdminLogin({...adminLogin, password: e.target.value})}
                          className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                          placeholder="Parol"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full py-4 rounded-xl font-semibold text-lg bg-green-600 text-white hover:bg-green-700 transition"
                      >
                        Kirish
                      </button>
                    </form>
                  </div>
                </div>
              </section>
            )}

            {/* Admin Panel View */}
            {view === 'admin' && isAdminLoggedIn && (
              <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                  <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
                    <button 
                      onClick={handleAdminLogout}
                      className="px-6 py-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition"
                    >
                      Chiqish
                    </button>
                  </div>
                  
                  {/* Tabs */}
                  <div className="flex gap-4 mb-8">
                    <button 
                      onClick={() => setEditStadium(null)}
                      className={`px-6 py-2 rounded-full transition ${!editStadium ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                      Stadionlar
                    </button>
                    <button 
                      onClick={() => setEditStadium('new')}
                      className={`px-6 py-2 rounded-full transition ${editStadium === 'new' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                      Yangi stadion
                    </button>
                  </div>
                  
                  {/* Add/Edit Stadium Form */}
                  {editStadium === 'new' && (
                    <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-md mb-8">
                      <h2 className="text-2xl font-bold mb-4 text-gray-900">Yangi stadion qo'shish</h2>
                      <form onSubmit={handleAddStadium} className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-gray-700 mb-2">Nomi</label>
                          <input
                            type="text"
                            required
                            value={newStadium.name}
                            onChange={(e) => setNewStadium({...newStadium, name: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-700 mb-2">Manzil</label>
                          <input
                            type="text"
                            required
                            value={newStadium.location}
                            onChange={(e) => setNewStadium({...newStadium, location: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-700 mb-2">Narx (so'm/soat)</label>
                          <input
                            type="number"
                            required
                            value={newStadium.price}
                            onChange={(e) => setNewStadium({...newStadium, price: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-700 mb-2">Kategoriya</label>
                          <select
                            required
                            value={newStadium.category}
                            onChange={(e) => setNewStadium({...newStadium, category: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500"
                          >
                            <option value="" className="text-gray-900">Kategoriyani tanlang</option>
                            <option value="Basic" className="text-gray-900">Basic</option>
                            <option value="Standard" className="text-gray-900">Standard</option>
                            <option value="Professional" className="text-gray-900">Professional</option>
                            <option value="Premium" className="text-gray-900">Premium</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-gray-700 mb-2">Rasm URL</label>
                          <input
                            type="text"
                            required
                            value={newStadium.image}
                            onChange={(e) => setNewStadium({...newStadium, image: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500"
                            placeholder="https://..."
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-gray-700 mb-2">Tavsif</label>
                          <textarea
                            required
                            value={newStadium.description}
                            onChange={(e) => setNewStadium({...newStadium, description: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none h-24"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <button
                            type="submit"
                            className="w-full py-3 rounded-xl font-semibold bg-green-600 text-white hover:bg-green-700 transition"
                          >
                            Qo'shish
                          </button>
                        </div>
                      </form>
                    </div>
                  )}
                  
                  {editStadium && editStadium !== 'new' && (
                    <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-md mb-8">
                      <h2 className="text-2xl font-bold mb-4 text-gray-900">Stadiumni tahrirlash</h2>
                      <form onSubmit={handleUpdateStadium} className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-gray-700 mb-2">Nomi</label>
                          <input
                            type="text"
                            required
                            value={newStadium.name}
                            onChange={(e) => setNewStadium({...newStadium, name: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-700 mb-2">Manzil</label>
                          <input
                            type="text"
                            required
                            value={newStadium.location}
                            onChange={(e) => setNewStadium({...newStadium, location: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-700 mb-2">Narx (so'm/soat)</label>
                          <input
                            type="number"
                            required
                            value={newStadium.price}
                            onChange={(e) => setNewStadium({...newStadium, price: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-700 mb-2">Kategoriya</label>
                          <select
                            required
                            value={newStadium.category}
                            onChange={(e) => setNewStadium({...newStadium, category: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500"
                          >
                            <option value="Basic" className="text-gray-900">Basic</option>
                            <option value="Standard" className="text-gray-900">Standard</option>
                            <option value="Professional" className="text-gray-900">Professional</option>
                            <option value="Premium" className="text-gray-900">Premium</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-gray-700 mb-2">Rasm URL</label>
                          <input
                            type="text"
                            required
                            value={newStadium.image}
                            onChange={(e) => setNewStadium({...newStadium, image: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-gray-700 mb-2">Tavsif</label>
                          <textarea
                            required
                            value={newStadium.description}
                            onChange={(e) => setNewStadium({...newStadium, description: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none h-24"
                          />
                        </div>
                        <div className="md:col-span-2 flex gap-4">
                          <button
                            type="submit"
                            className="flex-1 py-3 rounded-xl font-semibold bg-green-600 text-white hover:bg-green-700 transition"
                          >
                            Yangilash
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditStadium(null)}
                            className="flex-1 py-3 rounded-xl font-semibold bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
                          >
                            Bekor qilish
                          </button>
                        </div>
                      </form>
                    </div>
                  )}
                  
                  {/* Stadiums List */}
                  <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-md mb-8 animate-slide-up">
                    <h2 className="text-2xl font-bold mb-4 text-gray-900">Stadionlar ({stadiums.length})</h2>
                    <div className="space-y-3">
                      {stadiums.map((stadium, index) => (
                        <div key={stadium.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition-all duration-300 hover:scale-102 animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
                          <div className="flex items-center gap-4">
                            <img 
                              src={stadium.image} 
                              alt={stadium.name}
                              className="w-16 h-16 rounded-lg object-cover hover:scale-110 transition duration-300"
                            />
                            <div>
                              <div className="font-semibold text-gray-900">{stadium.name}</div>
                              <div className="text-sm text-gray-500">{stadium.location} • {stadium.price.toLocaleString()} so'm/soat</div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEditStadium(stadium)}
                              className="px-4 py-2 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 transition btn-hover-effect"
                            >
                              Tahrirlash
                            </button>
                            <button
                              onClick={() => handleDeleteStadium(stadium.id)}
                              className="px-4 py-2 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 transition btn-hover-effect"
                            >
                              O'chirish
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Booking Requests */}
                  <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-md animate-slide-up">
                    <h2 className="text-2xl font-bold mb-4 text-gray-900">Bron so'rovlari ({bookings.length})</h2>
                    {bookings.length === 0 ? (
                      <p className="text-gray-500 text-center py-8">Bron so'rovlari yo'q</p>
                    ) : (
                      <div className="space-y-3">
                        {bookings.map((booking, index) => (
                          <div key={booking.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition-all duration-300 animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
                            <div className="flex items-center justify-between mb-3">
                              <div>
                                <div className="font-semibold text-gray-900">{booking.name}</div>
                                <div className="text-sm text-gray-500">{booking.phone}</div>
                              </div>
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                booking.status === 'approved' ? 'bg-green-100 text-green-800' :
                                'bg-red-100 text-red-800'
                              }`}>
                                {booking.status === 'pending' ? 'Kutilmoqda' :
                                 booking.status === 'approved' ? 'Tasdiqlangan' :
                                 'Rad etilgan'}
                              </span>
                            </div>
                            <div className="text-sm text-gray-500 mb-3">
                              {booking.stadiumName} • {booking.date} • {booking.time} • {booking.duration} soat
                            </div>
                            {booking.status === 'pending' && (
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleBookingStatus(booking.id, 'approved')}
                                  className="flex-1 py-2 rounded-lg bg-green-100 text-green-700 hover:bg-green-200 transition btn-hover-effect"
                                >
                                  Tasdiqlash
                                </button>
                                <button
                                  onClick={() => handleBookingStatus(booking.id, 'rejected')}
                                  className="flex-1 py-2 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 transition btn-hover-effect"
                                >
                                  Rad etish
                                </button>
                                <button
                                  onClick={() => handleDeleteBooking(booking.id)}
                                  className="py-2 px-4 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition btn-hover-effect"
                                >
                                  O'chirish
                                </button>
                              </div>
                            )}
                            {booking.status !== 'pending' && (
                              <button
                                onClick={() => handleDeleteBooking(booking.id)}
                                className="w-full py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition btn-hover-effect"
                              >
                                O'chirish
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </section>
            )}
          </main>

          {/* Footer */}
          <footer className="bg-gray-50 border-t border-gray-200 mt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl">⚽</span>
                    <span className="text-xl font-bold text-green-600">StadiumBook</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Toshkentdagi eng yaxshi futbol stadionlarini onlayn bron qiling. Tez, qulay va ishonchli xizmat.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Tezkor havolalar</h4>
                  <ul className="space-y-2">
                    <li>
                      <button onClick={() => setView('home')} className="text-gray-500 hover:text-green-600 transition text-sm">
                        Bosh sahifa
                      </button>
                    </li>
                    <li>
                      <button onClick={() => isAdminLoggedIn ? setView('admin') : setView('admin-login')} className="text-gray-500 hover:text-green-600 transition text-sm">
                        Admin panel
                      </button>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Aloqa</h4>
                  <ul className="space-y-2 text-sm text-gray-500">
                    <li className="flex items-center gap-2">
                      <span>📞</span>
                      <span>+998 90 123 45 67</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span>✉️</span>
                      <span>info@stadiumbook.uz</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span>📍</span>
                      <span>Toshkent, O'zbekiston</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-400">
                  © {new Date().getFullYear()} StadiumBook. Barcha huquqlar himoyalangan.
                </p>
                <div className="flex gap-4">
                  <a href="#" className="text-gray-400 hover:text-green-600 transition text-sm">Telegram</a>
                  <a href="#" className="text-gray-400 hover:text-green-600 transition text-sm">Instagram</a>
                </div>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  )
}

export default Home