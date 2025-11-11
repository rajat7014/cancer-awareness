'use client'
import React, { useState, useEffect } from 'react'

export default function Home() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('✅ Thank you! Your message has been sent successfully!')
    setFormData({ name: '', email: '', message: '' })
  }

  // Floating bubbles background
  useEffect(() => {
    const container = document.querySelector('.bubbles')
    for (let i = 0; i < 12; i++) {
      const bubble = document.createElement('span')
      const size = Math.random() * 60
      bubble.style.width = `${20 + size}px`
      bubble.style.height = `${20 + size}px`
      bubble.style.left = `${Math.random() * 100}%`
      bubble.style.animationDuration = `${5 + Math.random() * 10}s`
      container.appendChild(bubble)
    }
  }, [])

  return (
    <main className='relative min-h-screen overflow-hidden flex flex-col items-center justify-center text-white'>
      {/* Animated Background */}
      <div className='bubbles absolute inset-0 overflow-hidden -z-10'></div>

      {/* Navbar */}
      <nav className='navbar w-full fixed top-0 left-0 flex justify-between items-center px-8 py-4 backdrop-blur-lg bg-white/10 shadow-lg z-20'>
        <h2 className='text-2xl font-bold bg-gradient-to-r from-yellow-300 to-pink-500 text-transparent bg-clip-text animate-float'>
          🎗️ Cancer Awareness
        </h2>
        <ul className='hidden md:flex gap-6 text-lg'>
          <li className='hover:text-pink-400 cursor-pointer'>Home</li>
          <li className='hover:text-pink-400 cursor-pointer'>About</li>
          <li className='hover:text-pink-400 cursor-pointer'>Awareness</li>
          <li className='hover:text-pink-400 cursor-pointer'>Contact</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className='flex flex-col md:flex-row justify-between items-center px-10 md:px-20 mt-24 w-full'>
        <div className='max-w-xl text-center md:text-left'>
          <div className='md:w-1/2 mt-10 md:mt-0 flex justify-center'></div>
          <h1>Spread Hope, Save Lives 💖</h1>
          <p className='mt-4 text-lg text-gray-200'>
            Together, we can raise awareness about cancer prevention, support
            patients, and inspire communities to take action.
          </p>
          <img
            src='https://images.unsplash.com/photo-1556761175-5973dc0f32e7'
            alt='Cancer Awareness'
            className='rounded-3xl shadow-xl w-full max-w-md hover:scale-105 transition-transform duration-500'
          />
        </div>

        {/* Contact Form */}
        <div className='contact-container w-full md:w-[420px] mt-10 md:mt-0 mx-auto bg-white/20 backdrop-blur-md rounded-3xl shadow-2xl p-8'>
          <h2 className='text-2xl font-bold mb-6 text-center text-yellow-300'>
            Get in Touch
          </h2>
          <form onSubmit={handleSubmit}>
            <input
              type='text'
              name='name'
              placeholder='Your Name'
              value={formData.name}
              onChange={handleChange}
              required
              className='w-full mb-3 p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-pink-400 outline-none transition'
            />
            <input
              type='email'
              name='email'
              placeholder='Your Email'
              value={formData.email}
              onChange={handleChange}
              required
              className='w-full mb-3 p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-pink-400 outline-none transition'
            />
            <textarea
              name='message'
              rows='4'
              placeholder='Your Message'
              value={formData.message}
              onChange={handleChange}
              required
              className='w-full mb-4 p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-pink-400 outline-none transition'
            />
            <button
              type='submit'
              className='w-full py-3 font-semibold bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg shadow-lg hover:scale-105 transition-all'
            >
              Send Message 🚀
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className='text-center mt-10 py-4 text-sm text-gray-200'>
        © 2025 <strong>Cancer Awareness & Support</strong> | Designed with ❤️ by
        Rajat Kumar
      </footer>
    </main>
  )
}

// src='https://images.unsplash.com/photo-1556761175-5973dc0f32e7'
