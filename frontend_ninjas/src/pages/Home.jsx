import React from 'react'
import { Link } from 'react-router-dom'
import courses from '../data/courses'
import CourseCard from '../components/CourseCard'

export default function Home(){
  return (
    <div>
      <section className="bg-indigo-600 rounded-lg p-8 text-white mb-8">
        <h1 className="text-3xl font-bold">Learn coding, build careers</h1>
        <p className="mt-2">Interactive courses, mentor support and real projects to get you job-ready.</p>
        <div className="mt-4">
          <Link to="/courses" className="inline-block bg-white text-indigo-600 px-4 py-2 rounded">Browse Courses</Link>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Popular Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {courses.slice(0,3).map(c => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </section>
    </div>
  )
}
