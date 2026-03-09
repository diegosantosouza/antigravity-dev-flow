import { Controller } from '@/shared/protocols/controller';
import { Request } from 'express';
import { HttpResponse } from '@/shared/protocols/http';
import { noContent } from '@/shared/helpers';
import { ResourceDeleteUsecase } from '../usecases/resource-delete-usecase';
import { ResourceIdSchema } from '../dto';

export class ResourceDeleteHttpController implements Controller {
  constructor(private usecase: ResourceDeleteUsecase) { }

  async handle(req: Request): Promise<HttpResponse> {
    const { id } = ResourceIdSchema.parse(req.params);
    await this.usecase.execute(id);
    return noContent();
  }
}
