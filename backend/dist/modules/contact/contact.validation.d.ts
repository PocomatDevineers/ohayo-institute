import { z } from 'zod';
export declare const contactSchema: z.ZodObject<{
    firstName: z.ZodString;
    lastName: z.ZodString;
    email: z.ZodString;
    phone: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    topic: z.ZodString;
    message: z.ZodString;
}, "strip", z.ZodTypeAny, {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    topic?: string;
    message?: string;
}, {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    topic?: string;
    message?: string;
}>;
export type ContactInput = z.infer<typeof contactSchema>;
export declare const validateContact: (data: unknown) => z.SafeParseReturnType<{
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    topic?: string;
    message?: string;
}, {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    topic?: string;
    message?: string;
}>;
//# sourceMappingURL=contact.validation.d.ts.map