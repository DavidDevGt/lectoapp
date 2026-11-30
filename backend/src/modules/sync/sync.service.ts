import { Prisma, PrismaClient } from '../../generated/prisma';
import { SyncContentQuery } from './sync.validator';
import { SyncContentDTO, SyncReadingDTO } from './sync.types';

/**
 * Contenido descargable para la app offline-first.
 *
 * El servidor es la única fuente de verdad: el celular solo reemplaza lo que aquí
 * cambió. El delta se calcula por `updatedAt` de la lectura o de cualquiera de sus
 * preguntas aprobadas; el borrado de una pregunta toca `reading.updatedAt`
 * (ver QuestionService.delete) porque ya no deja huella propia.
 */
export class SyncService {
  constructor(private readonly prisma: PrismaClient) {}

  async getContent(query: SyncContentQuery): Promise<SyncContentDTO> {
    const serverTimestamp = new Date();
    const since = query.since ? new Date(query.since) : null;

    const published: Prisma.ReadingWhereInput = { status: 'PUBLISHED', deletedAt: null };
    const changedSince: Prisma.ReadingWhereInput = since
      ? {
          OR: [
            { updatedAt: { gt: since } },
            { questions: { some: { status: 'APPROVED', updatedAt: { gt: since } } } },
          ],
        }
      : {};

    const [publishedRows, changed] = await Promise.all([
      this.prisma.reading.findMany({ where: published, select: { id: true } }),
      this.prisma.reading.findMany({
        where: { AND: [published, changedSince] },
        orderBy: [{ progressionLevel: 'asc' }, { order: 'asc' }],
        include: { questions: { where: { status: 'APPROVED' }, orderBy: { order: 'asc' } } },
      }),
    ]);

    return {
      serverTimestamp: serverTimestamp.toISOString(),
      publishedIds: publishedRows.map((reading) => reading.id),
      readings: changed.map(
        (reading): SyncReadingDTO => ({
          id: reading.id,
          title: reading.title,
          content: reading.content,
          comprehensionLevel: reading.comprehensionLevel,
          progressionLevel: reading.progressionLevel,
          coverImageUrl: reading.coverImageUrl,
          estimatedTimeMin: reading.estimatedTimeMin,
          order: reading.order,
          updatedAt: reading.updatedAt,
          questions: reading.questions.map((q) => ({
            id: q.id,
            statement: q.statement,
            type: q.type,
            options: q.options as { id: string; text: string }[],
            order: q.order,
          })),
        }),
      ),
    };
  }
}
