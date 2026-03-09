import { Controller } from '@/shared/protocols/controller';
import { Request } from 'express';
import { HttpResponse } from '@/shared/protocols/http';
import { zoodFormater } from '@/shared/helpers/zood-formater';
import { ok } from '@/shared/helpers';
import { ResourceUpdateUsecase } from '../usecases/resource-update-usecase';
import { ResourceUpdateSchema, ResourceIdSchema } from '../dto';

export class ResourceUpdateHttpController implements Controller {
  constructor(private usecase: ResourceUpdateUsecase) { }

  async handle(req: Request): Promise<HttpResponse> {
    const { id } = ResourceIdSchema.parse(req.params);
    const validation = ResourceUpdateSchema.safeParse(req.body);

    if (!validation.success) {
      return zoodFormater(validation);
    }

    const result = await this.usecase.execute(id, validation.data);
    return ok(result);
  }
}
