import { Controller } from '@/shared/protocols/controller';
import { Request } from 'express';
import { HttpResponse } from '@/shared/protocols/http';
import { zoodFormater } from '@/shared/helpers/zood-formater';
import { created } from '@/shared/helpers';
import { ResourceCreateUsecase } from '../usecases/resource-create-usecase';
import { ResourceCreateSchema } from '../dto/resource-create-dto';

export class ResourceCreateHttpController implements Controller {
  constructor(private usecase: ResourceCreateUsecase) { }

  async handle(req: Request): Promise<HttpResponse> {
    const validation = ResourceCreateSchema.safeParse(req.body);

    if (!validation.success) {
      return zoodFormater(validation);
    }

    const result = await this.usecase.execute(validation.data);
    return created(result);
  }
}
