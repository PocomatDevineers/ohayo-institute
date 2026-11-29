import { ServiceResponse } from './service.types.js';
declare class ServiceService {
    getAllServices(): Promise<ServiceResponse>;
    getServiceBySlug(slug: string): Promise<ServiceResponse>;
}
export declare const serviceService: ServiceService;
export {};
//# sourceMappingURL=service.service.d.ts.map