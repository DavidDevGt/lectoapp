import { z } from 'zod';

export const syncContentQuerySchema = z.object({
  // Marca del servidor devuelta por la sincronización anterior; sin ella se baja todo.
  since: z.string().datetime({ offset: true }).optional(),
});

export type SyncContentQuery = z.infer<typeof syncContentQuerySchema>;
