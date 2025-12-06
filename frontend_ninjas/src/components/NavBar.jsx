import React, { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function NavBar() {
  const [showLogin, setShowLogin] = useState(false)
  const [showRegister, setShowRegister] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    function onDocClick(e) {
      if (!containerRef.current) return
      if (!containerRef.current.contains(e.target)) {
        setShowLogin(false)
        setShowRegister(false)
      }
    }
    document.addEventListener('click', onDocClick)
    return () => document.removeEventListener('click', onDocClick)
  }, [])

  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between" ref={containerRef}>
        <Link to="/" className="text-xl font-bold text-indigo-600">CodingNinjas Clone</Link>
        <nav className="flex items-center gap-4">
          <Link to="/" className="text-gray-700 hover:text-indigo-600">Home</Link>
          <Link to="/courses" className="text-gray-700 hover:text-indigo-600">Courses</Link>

          <div className="relative">
            <button
              onClick={(e) => { e.stopPropagation(); setShowLogin(s => !s); setShowRegister(false) }}
              className="text-gray-700 hover:text-indigo-600"
            >
              Login
            </button>
            {showLogin && (
              <div className="absolute right-0 mt-2 w-44 bg-white border rounded shadow py-2 z-10">
                <Link to="/login/student" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Student Login</Link>
                <Link to="/login/instructor" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Instructor Login</Link>
                <Link to="/login/enterprise" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Enterprise Login</Link>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={(e) => { e.stopPropagation(); setShowRegister(s => !s); setShowLogin(false) }}
              className="text-gray-700 hover:text-indigo-600"
            >
              Register
            </button>
            {showRegister && (
              <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow py-2 z-10">
                <Link to="/register/student" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Register as Student</Link>
                <Link to="/register/instructor" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Register as Instructor</Link>
                <Link to="/register/enterprise" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Register for Enterprise</Link>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}
