import { BaseRepository } from '@/shared/repository/repository';
import { BaseModel } from '@/shared/models/base-model';
import { ResourceInterface, ResourceSchema } from '../schemas/resource-schema';
import { Resource } from '../entities/resource';

export class ResourceRepository extends BaseRepository<
  ResourceInterface,
  Omit<Resource, keyof BaseModel> // Type for creation (omitting IDs/Timestamps)
> {
  constructor() {
    super(ResourceSchema);
  }

  async findByName(name: string): Promise<ResourceInterface | null> {
    return ResourceSchema.findOne({ name });
  }
}
