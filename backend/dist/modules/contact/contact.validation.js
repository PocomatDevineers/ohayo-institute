import { z } from 'zod';
export const contactSchema = z.object({
    firstName: z
        .string()
        .min(1, 'First name is required')
        .max(50, 'First name must be at most 50 characters')
        .trim(),
    lastName: z
        .string()
        .min(1, 'Last name is required')
        .max(50, 'Last name must be at most 50 characters')
        .trim(),
    email: z
        .string()
        .min(1, 'Email is required')
        .email('Please provide a valid email address')
        .max(100, 'Email must be at most 100 characters')
        .trim()
        .toLowerCase(),
    phone: z
        .string()
        .max(20, 'Phone number must be at most 20 characters')
        .trim()
        .optional()
        .or(z.literal('')),
    topic: z
        .string()
        .min(1, 'Topic is required')
        .max(100, 'Topic must be at most 100 characters')
        .trim(),
    message: z
        .string()
        .min(10, 'Message must be at least 10 characters')
        .max(2000, 'Message must be at most 2000 characters')
        .trim(),
});
export const validateContact = (data) => {
    return contactSchema.safeParse(data);
};
//# sourceMappingURL=contact.validation.js.map