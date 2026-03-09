import { ResourceRepository } from '../repositories/resource-repository-mongo';
import { NotFoundError } from '@/shared/errors/not-found-error';

export class ResourceDeleteUsecase {
  constructor(private repository: ResourceRepository) { }

  async execute(id: string): Promise<void> {
    const existing = await this.repository.findById(id);
    if (!existing) {
      throw new NotFoundError('Resource not found');
    }

    await this.repository.delete({ _id: id });
  }
}
