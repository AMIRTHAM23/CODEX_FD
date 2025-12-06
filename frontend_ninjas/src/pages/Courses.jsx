import React from 'react'
import CourseCard from '../components/CourseCard'
import courses from '../data/courses'

export default function Courses(){
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">All Courses</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {courses.map(c => <CourseCard key={c.id} course={c} />)}
      </div>
    </div>
  )
}
