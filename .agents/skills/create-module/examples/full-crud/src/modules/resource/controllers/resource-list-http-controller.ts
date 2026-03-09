import { Controller } from '@/shared/protocols/controller';
import { Request } from 'express';
import { HttpResponse } from '@/shared/protocols/http';
import { zoodFormater } from '@/shared/helpers/zood-formater';
import { ok } from '@/shared/helpers';
import { ResourceListUsecase } from '../usecases/resource-list-usecase';
import { ResourceListSchema } from '../dto/resource-update-dto';

export class ResourceListHttpController implements Controller {
  constructor(private usecase: ResourceListUsecase) { }

  async handle(req: Request): Promise<HttpResponse> {
    const validation = ResourceListSchema.safeParse(req.query);

    if (!validation.success) {
      return zoodFormater(validation);
    }

    const result = await this.usecase.execute(validation.data);
    return ok(result);
  }
}
