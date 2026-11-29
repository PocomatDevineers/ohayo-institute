export interface ServiceDocument {
    _id: string;
    slug: string;
    name: string;
    shortBody: string;
    accent: string;
    cardHeader: string;
    badgeBg: string;
    badgeText: string;
    heroImage: string;
    heroLabel: string;
    heroTagline: string;
    headline: string;
    description: string;
    included: string[];
    checkIcon: string;
    factOne: {
        label: string;
        value: string;
    };
    factTwo: {
        label: string;
        value: string;
    };
    order: number;
    createdAt: Date;
    updatedAt: Date;
}
export interface ServiceResponse {
    success: boolean;
    count?: number;
    data: ServiceDocument | ServiceDocument[];
    message?: string;
}
//# sourceMappingURL=service.types.d.ts.map