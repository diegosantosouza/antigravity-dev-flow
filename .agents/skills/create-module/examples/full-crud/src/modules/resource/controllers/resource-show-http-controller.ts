import { Controller } from '@/shared/protocols/controller';
import { Request } from 'express';
import { HttpResponse } from '@/shared/protocols/http';
import { ok } from '@/shared/helpers';
import { ResourceShowUsecase } from '../usecases/resource-show-usecase';
import { ResourceIdSchema } from '../dto';

export class ResourceShowHttpController implements Controller {
  constructor(private usecase: ResourceShowUsecase) { }

  async handle(req: Request): Promise<HttpResponse> {
    const { id } = ResourceIdSchema.parse(req.params);
    const result = await this.usecase.execute(id);
    return ok(result);
  }
}
