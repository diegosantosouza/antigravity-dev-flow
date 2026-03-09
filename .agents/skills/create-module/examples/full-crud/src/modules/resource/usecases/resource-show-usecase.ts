import { ResourceRepository } from '../repositories/resource-repository-mongo';
import { ResourceOutputDto } from '../dto/resource-create-dto';
import { NotFoundError } from '@/shared/errors/not-found-error';

export class ResourceShowUsecase {
  constructor(private repository: ResourceRepository) { }

  async execute(id: string): Promise<ResourceOutputDto> {
    const result = await this.repository.findById(id);
    if (!result) {
      throw new NotFoundError('Resource not found');
    }
    return result;
  }
}
