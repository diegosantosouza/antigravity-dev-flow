import { ResourceShowHttpController } from '../controllers/resource-show-http-controller';
import { ResourceRepository } from '../repositories/resource-repository-mongo';
import { ResourceShowUsecase } from '../usecases/resource-show-usecase';

export const makeResourceShowController = (): ResourceShowHttpController => {
  const repository = new ResourceRepository();
  const usecase = new ResourceShowUsecase(repository);
  return new ResourceShowHttpController(usecase);
};
