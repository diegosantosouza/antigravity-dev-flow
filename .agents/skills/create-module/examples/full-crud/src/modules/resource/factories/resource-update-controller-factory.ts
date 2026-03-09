import { ResourceUpdateHttpController } from '../controllers/resource-update-http-controller';
import { ResourceRepository } from '../repositories/resource-repository-mongo';
import { ResourceUpdateUsecase } from '../usecases/resource-update-usecase';

export const makeResourceUpdateController = (): ResourceUpdateHttpController => {
  const repository = new ResourceRepository();
  const usecase = new ResourceUpdateUsecase(repository);
  return new ResourceUpdateHttpController(usecase);
};
