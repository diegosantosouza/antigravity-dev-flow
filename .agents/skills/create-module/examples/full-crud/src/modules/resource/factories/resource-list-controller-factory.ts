import { ResourceListHttpController } from '../controllers/resource-list-http-controller';
import { ResourceRepository } from '../repositories/resource-repository-mongo';
import { ResourceListUsecase } from '../usecases/resource-list-usecase';

export const makeResourceListController = (): ResourceListHttpController => {
  const repository = new ResourceRepository();
  const usecase = new ResourceListUsecase(repository);
  return new ResourceListHttpController(usecase);
};
