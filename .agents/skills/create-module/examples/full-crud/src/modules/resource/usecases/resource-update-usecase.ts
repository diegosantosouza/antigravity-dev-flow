import { ResourceRepository } from '../repositories/resource-repository-mongo';
import { ResourceUpdateDto } from '../dto/resource-update-dto';
import { ResourceOutputDto } from '../dto/resource-create-dto';
import { NotFoundError } from '@/shared/errors/not-found-error';

export class ResourceUpdateUsecase {
  constructor(private repository: ResourceRepository) { }

  async execute(id: string, input: ResourceUpdateDto): Promise<ResourceOutputDto> {
    const existing = await this.repository.findById(id);
    if (!existing) {
      throw new NotFoundError('Resource not found');
    }

    // Repository Update usually returns the updated document
    const updated = await this.repository.update({ _id: id }, input);
    if (!updated) {
      throw new NotFoundError('Failed to update resource');
    }
    return updated;
  }
}
