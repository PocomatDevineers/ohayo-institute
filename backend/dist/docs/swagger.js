import swaggerJsdoc from 'swagger-jsdoc';
import { env } from '../config/env.js';
const swaggerOptions = {
    definition: {
        openapi: '3.0.3',
        info: {
            title: 'Ohayo Educational Institute API',
            version: '1.0.0',
            description: 'Public REST API for Ohayo Educational Institute - Japanese language courses, counseling, documentation, and visa processing services.',
            contact: {
                name: 'Ohayo Educational Institute',
                email: 'ohayoedu@gmail.com',
                url: 'https://ohayo.edu.np',
            },
            license: {
                name: 'MIT',
                url: 'https://opensource.org/licenses/MIT',
            },
        },
        servers: [
            {
                url: `http://localhost:${env.port}`,
                description: 'Development server',
            },
            {
                url: 'https://api.ohayo.edu.np',
                description: 'Production server',
            },
        ],
        components: {
            schemas: {
                ContactInput: {
                    type: 'object',
                    required: ['firstName', 'lastName', 'email', 'topic', 'message'],
                    properties: {
                        firstName: {
                            type: 'string',
                            minLength: 1,
                            maxLength: 50,
                            description: 'First name of the inquirer',
                            example: 'Suman',
                        },
                        lastName: {
                            type: 'string',
                            minLength: 1,
                            maxLength: 50,
                            description: 'Last name of the inquirer',
                            example: 'Gurung',
                        },
                        email: {
                            type: 'string',
                            format: 'email',
                            maxLength: 100,
                            description: 'Email address for contact',
                            example: 'suman.gurung@example.com',
                        },
                        phone: {
                            type: 'string',
                            maxLength: 20,
                            description: 'Phone number (optional)',
                            example: '+977-9800000000',
                        },
                        topic: {
                            type: 'string',
                            minLength: 1,
                            maxLength: 100,
                            description: 'Topic of inquiry',
                            example: 'Language Class',
                        },
                        message: {
                            type: 'string',
                            minLength: 10,
                            maxLength: 2000,
                            description: 'Detailed message content',
                            example: 'Hello, I am interested in joining the morning batch for the JLPT N5 course.',
                        },
                    },
                },
                ContactResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: true },
                        message: { type: 'string', example: 'Thank you, Suman! Your message has been received.' },
                        data: {
                            type: 'object',
                            properties: {
                                _id: { type: 'string', example: '64f8a1b2c3d4e5f6a7b8c9d0' },
                                firstName: { type: 'string', example: 'Suman' },
                                lastName: { type: 'string', example: 'Gurung' },
                                email: { type: 'string', example: 'suman.gurung@example.com' },
                                phone: { type: 'string', example: '+977-9800000000' },
                                topic: { type: 'string', example: 'Language Class' },
                                message: { type: 'string', example: 'Hello, I am interested in joining...' },
                                status: { type: 'string', enum: ['new', 'in_review', 'contacted'], example: 'new' },
                                createdAt: { type: 'string', format: 'date-time' },
                                updatedAt: { type: 'string', format: 'date-time' },
                            },
                        },
                        errors: {
                            type: 'object',
                            description: 'Validation errors if any',
                            example: { email: 'Please provide a valid email address' },
                        },
                    },
                },
                ContactListResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: true },
                        count: { type: 'integer', example: 25 },
                        data: {
                            type: 'array',
                            items: { $ref: '#/components/schemas/ContactResponse/properties/data' },
                        },
                    },
                },
                Service: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string' },
                        slug: { type: 'string', example: 'counseling' },
                        name: { type: 'string', example: 'Counseling' },
                        shortBody: { type: 'string' },
                        accent: { type: 'string' },
                        cardHeader: { type: 'string' },
                        badgeBg: { type: 'string' },
                        badgeText: { type: 'string' },
                        heroImage: { type: 'string' },
                        heroLabel: { type: 'string' },
                        heroTagline: { type: 'string' },
                        headline: { type: 'string' },
                        description: { type: 'string' },
                        included: { type: 'array', items: { type: 'string' } },
                        checkIcon: { type: 'string' },
                        factOne: { type: 'object', properties: { label: { type: 'string' }, value: { type: 'string' } } },
                        factTwo: { type: 'object', properties: { label: { type: 'string' }, value: { type: 'string' } } },
                        order: { type: 'integer' },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' },
                    },
                },
                ServiceResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean' },
                        count: { type: 'integer' },
                        data: { type: 'array', items: { $ref: '#/components/schemas/Service' } },
                        message: { type: 'string' },
                    },
                },
                Course: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string' },
                        level: { type: 'string', example: 'N5' },
                        name: { type: 'string', example: 'Beginner' },
                        body: { type: 'string' },
                        duration: { type: 'string', example: '3 months' },
                        price: { type: 'string', example: '6,000' },
                        accent: { type: 'string' },
                        surface: { type: 'string' },
                        border: { type: 'string' },
                        order: { type: 'integer' },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' },
                    },
                },
                CourseResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean' },
                        count: { type: 'integer' },
                        data: { type: 'array', items: { $ref: '#/components/schemas/Course' } },
                        message: { type: 'string' },
                    },
                },
                Blog: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string' },
                        type: { type: 'string', enum: ['featured', 'side', 'card'] },
                        title: { type: 'string' },
                        body: { type: 'string' },
                        date: { type: 'string' },
                        image: { type: 'string' },
                        order: { type: 'integer' },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' },
                    },
                },
                BlogResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean' },
                        count: { type: 'integer' },
                        data: { type: 'array', items: { $ref: '#/components/schemas/Blog' } },
                        message: { type: 'string' },
                    },
                },
                Testimonial: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string' },
                        name: { type: 'string' },
                        avatar: { type: 'string' },
                        quote: { type: 'string' },
                        rating: { type: 'integer', minimum: 1, maximum: 5 },
                        order: { type: 'integer' },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' },
                    },
                },
                TestimonialResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean' },
                        count: { type: 'integer' },
                        data: { type: 'array', items: { $ref: '#/components/schemas/Testimonial' } },
                        message: { type: 'string' },
                    },
                },
                HealthResponse: {
                    type: 'object',
                    properties: {
                        status: { type: 'string', example: 'online' },
                        timestamp: { type: 'string', format: 'date-time' },
                        database: { type: 'string', enum: ['connected', 'fallback-mode'] },
                        message: { type: 'string' },
                    },
                },
                ErrorResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: false },
                        message: { type: 'string' },
                        errors: { type: 'object' },
                        stack: { type: 'string' },
                    },
                },
            },
            responses: {
                BadRequest: {
                    description: 'Validation error',
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/ErrorResponse' },
                        },
                    },
                },
                NotFound: {
                    description: 'Resource not found',
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/ErrorResponse' },
                        },
                    },
                },
                TooManyRequests: {
                    description: 'Rate limit exceeded',
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/ErrorResponse' },
                        },
                    },
                },
                InternalError: {
                    description: 'Internal server error',
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/ErrorResponse' },
                        },
                    },
                },
            },
        },
        tags: [
            { name: 'Health', description: 'API health checks' },
            { name: 'Contact', description: 'Contact form submissions' },
            { name: 'Services', description: 'Educational services' },
            { name: 'Courses', description: 'Japanese language courses' },
            { name: 'Blogs', description: 'Blog posts and articles' },
            { name: 'Testimonials', description: 'Student testimonials' },
        ],
    },
    apis: ['./src/modules/**/*.routes.ts'],
};
export const swaggerSpec = swaggerJsdoc(swaggerOptions);
//# sourceMappingURL=swagger.js.map