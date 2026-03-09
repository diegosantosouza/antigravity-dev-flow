import { ResourceDeleteHttpController } from '../controllers/resource-delete-http-controller';
import { ResourceRepository } from '../repositories/resource-repository-mongo';
import { ResourceDeleteUsecase } from '../usecases/resource-delete-usecase';

export const makeResourceDeleteController = (): ResourceDeleteHttpController => {
  const repository = new ResourceRepository();
  const usecase = new ResourceDeleteUsecase(repository);
  return new ResourceDeleteHttpController(usecase);
};
