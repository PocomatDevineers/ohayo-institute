export interface TestimonialDocument {
    _id: string;
    name: string;
    avatar: string;
    quote: string;
    rating: number;
    order: number;
    createdAt: Date;
    updatedAt: Date;
}
export interface TestimonialResponse {
    success: boolean;
    count?: number;
    data: TestimonialDocument | TestimonialDocument[];
    message?: string;
}
//# sourceMappingURL=testimonial.types.d.ts.map