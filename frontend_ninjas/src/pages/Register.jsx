import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'

export default function Register(){
  const { role } = useParams()
  const navigate = useNavigate()

  function onSubmit(e){
    e.preventDefault()
    // frontend-only stub: show success and redirect
    alert(`Registered as ${role || 'user'} (demo)`)
    navigate('/')
  }

  return (
    <div className="max-w-md mx-auto bg-white shadow-sm rounded p-6">
      <h1 className="text-2xl font-bold mb-4">Register {role ? `- ${role}` : ''}</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Full name</label>
          <input required type="text" className="mt-1 block w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input required type="email" className="mt-1 block w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Password</label>
          <input required type="password" className="mt-1 block w-full border rounded px-3 py-2" />
        </div>
        <div className="flex items-center justify-between">
          <button className="bg-indigo-600 text-white px-4 py-2 rounded">Create account</button>
        </div>
      </form>
    </div>
  )
}
