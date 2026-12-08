import { Model, FilterQuery, UpdateQuery, SortOrder } from 'mongoose';

export abstract class BaseRepository<T = any> {
  protected model: Model<any>;

  constructor(model: Model<any>) {
    this.model = model;
  }

  async findAll(filter: FilterQuery<any> = {}, sort: Record<string, SortOrder> = {}): Promise<T[]> {
    return this.model.find(filter).sort(sort).lean().exec() as Promise<T[]>;
  }

  async findById(id: string): Promise<T | null> {
    return this.model.findById(id).lean().exec() as Promise<T | null>;
  }

  async create(data: Partial<T>): Promise<T> {
    return this.model.create(data);
  }

  async updateById(id: string, data: UpdateQuery<any>): Promise<T | null> {
    return this.model.findByIdAndUpdate(id, data, { new: true, runValidators: true }).lean().exec() as Promise<T | null>;
  }

  async deleteById(id: string): Promise<T | null> {
    return this.model.findByIdAndDelete(id).lean().exec() as Promise<T | null>;
  }
}
