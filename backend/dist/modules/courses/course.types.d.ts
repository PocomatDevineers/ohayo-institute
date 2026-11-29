export interface CourseDocument {
    _id: string;
    level: string;
    name: string;
    body: string;
    duration: string;
    price: string;
    accent: string;
    surface: string;
    border: string;
    order: number;
    createdAt: Date;
    updatedAt: Date;
}
export interface CourseResponse {
    success: boolean;
    count?: number;
    data: CourseDocument | CourseDocument[];
    message?: string;
}
//# sourceMappingURL=course.types.d.ts.map