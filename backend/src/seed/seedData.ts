// Admin seed data
export const adminSeedData = {
  email: 'admin@ohayo.institute',
  password: 'Admin@123456',
  name: 'Super Admin',
  role: 'super_admin' as const,
  isActive: true,
};

// Blog seed data (if needed for fallback)
export const blogsData = [
  {
    _id: '1',
    type: 'featured' as const,
    title: 'Welcome to Ohayo Institute',
    body: 'Discover the future of education with our innovative approach to learning.',
    date: 'January 15, 2026',
    image: '/images/blog-1.jpg',
    order: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: '2',
    type: 'side' as const,
    title: 'Student Success Stories',
    body: 'Read about how our students achieve their dreams with Ohayo Institute.',
    date: 'February 20, 2026',
    image: '/images/blog-2.jpg',
    order: 2,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: '3',
    type: 'card' as const,
    title: 'New Course Launch',
    body: 'Introducing our latest course on Advanced Web Development.',
    date: 'March 10, 2026',
    image: '/images/blog-3.jpg',
    order: 3,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

// Courses seed data
export const coursesData = [
  {
    _id: '1',
    level: 'N5',
    name: 'Japanese N5',
    body: 'Beginner level Japanese course covering basic grammar, vocabulary, and kanji.',
    duration: '3 months',
    students: 150,
    price: 15000,
    image: '/images/course-n5.jpg',
    order: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: '2',
    level: 'N4',
    name: 'Japanese N4',
    body: 'Elementary level Japanese course building on N5 foundations.',
    duration: '3 months',
    students: 120,
    price: 18000,
    image: '/images/course-n4.jpg',
    order: 2,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: '3',
    level: 'N3',
    name: 'Japanese N3',
    body: 'Intermediate level Japanese course for more complex grammar and vocabulary.',
    duration: '4 months',
    students: 100,
    price: 22000,
    image: '/images/course-n3.jpg',
    order: 3,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

// Testimonials seed data
export const testimonialsData = [
  {
    _id: '1',
    name: 'Priya Sharma',
    avatar: '/images/testimonial-1.jpg',
    quote: 'Ohayo Institute helped me pass JLPT N3 in just 6 months! The teachers are amazing.',
    rating: 5,
    order: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: '2',
    name: 'Rajesh Kumar',
    avatar: '/images/testimonial-2.jpg',
    quote: 'Best Japanese language institute in Delhi. Highly recommended for JLPT preparation.',
    rating: 5,
    order: 2,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: '3',
    name: 'Anita Singh',
    avatar: '/images/testimonial-3.jpg',
    quote: 'The structured curriculum and regular practice tests made my learning journey smooth.',
    rating: 4,
    order: 3,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];