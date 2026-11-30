import { Request, Response, NextFunction } from 'express';
import { SyncService } from './sync.service';
import { ApiResponse } from '../../shared/types/api-response';
import { AuthenticationError } from '../../shared/errors';
import { SyncContentQuery } from './sync.validator';

export class SyncController {
  constructor(private readonly syncService: SyncService) {}

  content = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new AuthenticationError();
      const query = req.query as unknown as SyncContentQuery;
      const data = await this.syncService.getContent(query);
      const response: ApiResponse<typeof data> = { success: true, data, error: null };
      res.json(response);
    } catch (error) {
      next(error);
    }
  };
}
