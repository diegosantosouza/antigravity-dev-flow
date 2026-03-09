import { ResourceRepository } from '../repositories/resource-repository-mongo';
import { ResourceListDto } from '../dto/resource-update-dto'; // Reusing assuming it's there
import { PaginateResult } from 'mongoose';
import { ResourceInterface } from '../schemas/resource-schema';

export class ResourceListUsecase {
  constructor(private repository: ResourceRepository) { }

  async execute(input: ResourceListDto): Promise<PaginateResult<ResourceInterface>> {
    // Repository paginate would be implemented in base or custom
    return await this.repository.paginate(input);
  }
}
