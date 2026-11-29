import { ServiceDocument } from './service.types.js';
declare class ServiceRepository {
    findAll(): Promise<ServiceDocument[]>;
    findBySlug(slug: string): Promise<ServiceDocument | null>;
}
export declare const serviceRepository: ServiceRepository;
export {};
//# sourceMappingURL=service.repository.d.ts.map