import { ResourceCreateHttpController } from '../controllers/resource-create-http-controller';
import { ResourceRepository } from '../repositories/resource-repository-mongo';
import { ResourceCreateUsecase } from '../usecases/resource-create-usecase';

export const makeResourceCreateController = (): ResourceCreateHttpController => {
  const repository = new ResourceRepository();
  const usecase = new ResourceCreateUsecase(repository);
  return new ResourceCreateHttpController(usecase);
};
