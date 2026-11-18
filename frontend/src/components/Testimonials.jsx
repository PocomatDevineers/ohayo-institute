import { useState, useEffect } from 'react'
import {
  starsFive,
  avatarOne,
  avatarTwo,
  avatarThree,
  avatarFour,
} from '../assets/index.js'
import { fetchTestimonials, fallbackTestimonials } from '../api/testimonialsApi.js'
import './Testimonials.css'

export default function Testimonials() {
  const [feedback, setFeedback] = useState(fallbackTestimonials)

  useEffect(() => {
    let mounted = true
    fetchTestimonials().then((data) => {
      if (mounted && data && data.length > 0) {

        console.log(data);
        setFeedback(data)
      }
    })
    return () => {
      mounted = false
    }
  }, [])

  console.log(feedback)

  return (
    <section className="testimonials section section--slate" id="feedback">
      <h2 className="testimonials__title">Our student feedback</h2>

      <ul className="testimonials__grid container">
        {feedback.map((item) => (
          <li className="feedback" key={item.name}>
            <img className="feedback__avatar" src={item.avatar} alt="" />
            <p className="feedback__name">{item.name}</p>
            <img className="feedback__stars" src={starsFive} alt="Rated 5 out of 5" />
            <p className="feedback__quote">{item.quote}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

