import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { iconDuration, iconPrice } from '../assets/index.js'
import { fetchCourses, fallbackCourses } from '../api/coursesApi.js'
import './Courses.css'

export default function Courses() {
  const [courses, setCourses] = useState(fallbackCourses)

  useEffect(() => {
    let mounted = true
    fetchCourses().then((data) => {
      if (mounted && data && data.length > 0) {
        setCourses(data)
      }
    })
    return () => {
      mounted = false
    }
  }, [])

  return (
    <section className="courses section" id="courses">
      <div className="section__head container">
        <h2 className="section__title">Japanese language courses</h2>
        <p className="courses__subtitle">
          JLPT-aligned courses from absolute beginner to advanced fluency, with morning and
          evening batches.
        </p>
      </div>

      <ul className="courses__grid container">
        {courses.map((course) => (
          <li
            className="course-card"
            key={course.level}
            style={{
              '--course-accent': course.accent || '#22c55e',
              background: course.surface || '#f0fdf4',
              borderColor: course.border || '#cae9d5',
            }}
          >
            <div className="course-card__header">
              <p className="course-card__level">{course.level}</p>
              <p className="course-card__name">{course.name}</p>
            </div>

            <p className="course-card__body">{course.body}</p>

            <p className="course-card__meta" style={{ borderColor: course.border || '#cae9d5' }}>
              <img src={iconDuration} alt="" />
              {course.duration}
            </p>
            <p className="course-card__meta" style={{ borderColor: course.border || '#cae9d5' }}>
              <img src={iconPrice} alt="" />
              {course.price}
            </p>

            <Link className="course-card__cta" to="/services/language-class">
              Enroll now
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

