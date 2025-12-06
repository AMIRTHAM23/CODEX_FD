import React from 'react'
import { useParams, Link } from 'react-router-dom'
import courses from '../data/courses'

export default function CourseDetail(){
  const { id } = useParams()
  const course = courses.find(c => c.id === id)

  if(!course) return <div>Course not found</div>

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-sm rounded p-6">
      <h1 className="text-2xl font-bold mb-2">{course.title}</h1>
      <div className="text-sm text-gray-600 mb-4">{course.level} • {course.duration}</div>
      <p className="mb-4">{course.details}</p>
      <div className="flex items-center gap-3">
        <button className="bg-indigo-600 text-white px-4 py-2 rounded">Enroll Now</button>
        <Link to="/courses" className="text-indigo-600">Back to courses</Link>
      </div>
    </div>
  )
}
