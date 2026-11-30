import { Router } from 'express';
import { SyncController } from './sync.controller';
import { authenticate, authorize } from '../../middleware/auth.middleware';
import { validate } from '../../middleware/validate.middleware';
import { syncContentQuerySchema } from './sync.validator';
import { UserRole } from '../../generated/prisma';

export function createSyncRoutes(controller: SyncController): Router {
  const router = Router();

  router.get(
    '/content',
    authenticate,
    authorize(UserRole.STUDENT),
    validate(syncContentQuerySchema, 'query'),
    controller.content,
  );

  return router;
}
