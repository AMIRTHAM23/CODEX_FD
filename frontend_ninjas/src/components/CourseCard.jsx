import React from 'react'
import { Link } from 'react-router-dom'

export default function CourseCard({ course }){
  return (
    <div className="bg-white shadow-sm rounded overflow-hidden">
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-800">{course.title}</h3>
        <p className="text-sm text-gray-600 mt-2">{course.short}</p>
      </div>
      <div className="p-4 border-t flex items-center justify-between">
        <div className="text-sm text-gray-700">{course.level} • {course.duration}</div>
        <Link to={`/courses/${course.id}`} className="text-indigo-600 hover:underline">View</Link>
      </div>
    </div>
  )
}
