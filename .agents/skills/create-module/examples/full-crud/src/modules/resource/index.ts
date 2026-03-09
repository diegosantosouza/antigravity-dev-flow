import { Router } from 'express';
import { makeResourceCreateController } from './factories/resource-create-controller-factory';
import { makeResourceListController } from './factories/resource-list-controller-factory';
import { makeResourceShowController } from './factories/resource-show-controller-factory';
import { makeResourceUpdateController } from './factories/resource-update-controller-factory';
import { makeResourceDeleteController } from './factories/resource-delete-controller-factory';
import { expressRouteAdapter } from '@/shared/adapters/express-route-adapter';

const router = Router();

router.post('/', expressRouteAdapter(makeResourceCreateController()));
router.get('/', expressRouteAdapter(makeResourceListController()));
router.get('/:id', expressRouteAdapter(makeResourceShowController()));
router.put('/:id', expressRouteAdapter(makeResourceUpdateController()));
router.delete('/:id', expressRouteAdapter(makeResourceDeleteController()));

export { router as resourceRouter };
