import { AdminDocument } from './admin.types.js';
declare class AdminRepository {
    create(data: Partial<AdminDocument>): Promise<AdminDocument>;
    findByEmail(email: string): Promise<AdminDocument | null>;
    findById(id: string): Promise<AdminDocument | null>;
    findByIdWithPassword(id: string): Promise<AdminDocument | null>;
    findAll(): Promise<AdminDocument[]>;
    updateById(id: string, data: Partial<AdminDocument>): Promise<AdminDocument | null>;
    updateLastLogin(id: string): Promise<AdminDocument | null>;
    deleteById(id: string): Promise<AdminDocument | null>;
    existsByEmail(email: string, excludeId?: string): Promise<boolean>;
}
export declare const adminRepository: AdminRepository;
export {};
//# sourceMappingURL=admin.repository.d.ts.map