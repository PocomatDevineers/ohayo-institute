import { Link } from 'react-router-dom'
import { Icon } from './UI/Icon.jsx'
import { Card, CardContent } from './UI/Card.jsx'
import { Badge } from './UI/Badge.jsx'
import { useCourses } from '../hooks/queries/useInstituteQueries'

const COURSE_LEVELS = {
  N5: { name: 'Beginner', color: 'green', accent: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200', icon: '🟢' },
  N4: { name: 'Elementary', color: 'blue', accent: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200', icon: '🔵' },
  N3: { name: 'Intermediate', color: 'red', accent: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', icon: '🔴' },
}

export default function Courses() {
  const { data: courses = [], isLoading } = useCourses()

  if (isLoading) {
    return (
      <section className="section py-20 lg:py-28" id="courses">
        <div className="container">
          <div className="section__head text-center mb-12 lg:mb-16">
            <h2 className="section__title">Japanese Language Courses</h2>
            <p className="section__subtitle mt-4 max-w-2xl mx-auto">
              JLPT-aligned courses from absolute beginner to intermediate fluency, with morning and evening batches.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="group">
                <div className="aspect-[4/3] rounded-2xl bg-slate-100 animate-pulse" />
                <div className="mt-4 h-6 bg-slate-100 rounded animate-pulse w-1/3" />
                <div className="mt-2 h-4 bg-slate-100 rounded animate-pulse w-1/2" />
                <div className="mt-2 h-4 bg-slate-100 rounded animate-pulse w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  // Filter and sort courses: N5, N4, N3 only
  const validCourses = courses
    .filter((c) => ['N5', 'N4', 'N3'].includes(c.level))
    .sort((a, b) => ['N5', 'N4', 'N3'].indexOf(a.level) - ['N5', 'N4', 'N3'].indexOf(b.level))

  return (
    <section className="section py-20 lg:py-28" id="courses">
      <div className="container">
        <div className="section__head text-center mb-12 lg:mb-16">
          <h2 className="section__title">Japanese Language Courses</h2>
          <p className="section__subtitle mt-4 max-w-2xl mx-auto">
            JLPT-aligned courses from absolute beginner to intermediate fluency, with morning and evening batches.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {validCourses.map((course) => {
            const levelInfo = COURSE_LEVELS[course.level] || COURSE_LEVELS.N5
            const accentColor = course.accent || levelInfo.accent.replace('text-', '').replace('600', '500')

            return (
              <Card
                key={course._id || course.level}
                variant="bordered"
                hoverable={true}
                className={`relative overflow-hidden transition-all duration-300 group ${levelInfo.border} ${levelInfo.bg}`}
              >
                {/* Accent top bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r" style={{ backgroundColor: course.accent || '' }} />

                <CardContent className="p-6 h-full flex flex-col relative">
                  <div className="flex items-center gap-2 mb-4">
                    <Badge variant={levelInfo.color} className="text-xs">
                      {course.level}
                    </Badge>
                    <span className="text-sm font-medium text-muted">{levelInfo.name}</span>
                  </div>

                  <h3 className="card__title mb-3 text-xl font-bold text-navy">{course.name}</h3>

                  <p className="card__description text-muted flex-1 mb-6">{course.body}</p>

                  <div className="flex items-center gap-2 text-sm text-muted mb-6 pb-4 border-b border-current/10">
                    <Icon name="clock" size="sm" />
                    <span>{course.duration}</span>
                  </div>

                  <Link to="/services/language-class" className="w-full text-center">
                    <Button variant="outline" size="lg" className={`group ${levelInfo.accent} border-current/20 hover:bg-current/10`}>
                      Enroll Now
                      <Icon name="arrowRight" size="sm" className="transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {validCourses.length === 0 && (
          <div className="text-center py-12">
            <Icon name="bookOpen" size="xl" className="text-muted mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-navy mb-2">No courses available</h3>
            <p className="text-muted">Please check back later for course offerings.</p>
          </div>
        )}
      </div>
    </section>
  )
}