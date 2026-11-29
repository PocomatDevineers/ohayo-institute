export declare const adminSeedData: {
    email: string;
    password: string;
    name: string;
    role: 'super_admin';
    isActive: boolean;
};
export declare const blogsData: ({
    _id: string;
    type: 'featured';
    title: string;
    body: string;
    date: string;
    image: string;
    order: number;
    createdAt: Date;
    updatedAt: Date;
} | {
    _id: string;
    type: 'side';
    title: string;
    body: string;
    date: string;
    image: string;
    order: number;
    createdAt: Date;
    updatedAt: Date;
} | {
    _id: string;
    type: 'card';
    title: string;
    body: string;
    date: string;
    image: string;
    order: number;
    createdAt: Date;
    updatedAt: Date;
})[];
export declare const coursesData: {
    _id: string;
    level: string;
    name: string;
    body: string;
    duration: string;
    students: number;
    price: number;
    image: string;
    order: number;
    createdAt: Date;
    updatedAt: Date;
}[];
export declare const testimonialsData: {
    _id: string;
    name: string;
    avatar: string;
    quote: string;
    rating: number;
    order: number;
    createdAt: Date;
    updatedAt: Date;
}[];
//# sourceMappingURL=seedData.d.ts.map