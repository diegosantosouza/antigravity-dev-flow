import { ResourceRepository } from '../repositories/resource-repository-mongo';
import { ResourceCreateDto, ResourceOutputDto } from '../dto/resource-create-dto';
import { BadRequestError } from '@/shared/errors/bad-request-error';

export class ResourceCreateUsecase {
  constructor(private repository: ResourceRepository) { }

  async execute(input: ResourceCreateDto): Promise<ResourceOutputDto> {
    const exists = await this.repository.findByName(input.name);
    if (exists) {
      throw new BadRequestError('Resource already exists');
    }

    return await this.repository.create(input);
  }
}
