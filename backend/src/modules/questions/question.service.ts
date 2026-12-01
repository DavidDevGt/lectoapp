import { PrismaClient, UserRole } from '../../generated/prisma';
import { NotFoundError, ValidationError } from '../../shared/errors';
import { sanitizePlainText } from '../../shared/utils/sanitize-html';
import { CreateQuestionInput, QuestionQuery, UpdateQuestionInput } from './question.validator';
import { QuestionDTO } from './question.types';

type QuestionTextInput = Partial<Pick<CreateQuestionInput, 'statement' | 'explanation' | 'options'>>;

function sanitizeQuestionText(input: QuestionTextInput): QuestionTextInput {
  return {
    ...(input.statement !== undefined && { statement: sanitizePlainText(input.statement) }),
    ...(input.explanation !== undefined && { explanation: sanitizePlainText(input.explanation) }),
    ...(input.options !== undefined && {
      options: input.options.map((option) => ({ ...option, text: sanitizePlainText(option.text) })),
    }),
  };
}

export class QuestionService {
  constructor(private readonly prisma: PrismaClient) {}

  async findAllByReading(
    readingId: string,
    role: UserRole,
    query: QuestionQuery,
  ): Promise<QuestionDTO[]> {
    await this.assertReadingVisible(readingId, role);

    const isAdmin = role === UserRole.ADMIN;

    const questions = await this.prisma.question.findMany({
      where: {
        readingId,
        status: isAdmin ? query.status : 'APPROVED',
      },
      orderBy: { order: 'asc' },
    });

    return questions.map((q) => ({
      id: q.id,
      statement: q.statement,
      type: q.type,
      options: q.options as { id: string; text: string }[],
      order: q.order,
      isAiGenerated: q.isAiGenerated,
      ...(isAdmin ? { correctAnswer: q.correctAnswer, explanation: q.explanation, status: q.status } : {}),
    }));
  }

  async create(readingId: string, input: CreateQuestionInput) {
    await this.assertReadingExists(readingId);
    const order = input.order ?? (await this.nextOrder(readingId));

    return this.prisma.question.create({
      data: {
        readingId,
        statement: sanitizePlainText(input.statement),
        type: input.type,
        options: input.options.map((option) => ({ ...option, text: sanitizePlainText(option.text) })),
        correctAnswer: input.correctAnswer,
        explanation: input.explanation !== undefined ? sanitizePlainText(input.explanation) : undefined,
        order,
        isAiGenerated: false,
        status: 'APPROVED',
      },
    });
  }

  async update(readingId: string, id: string, input: UpdateQuestionInput) {
    await this.assertQuestionExists(readingId, id);
    return this.prisma.question.update({
      where: { id },
      data: { ...input, ...sanitizeQuestionText(input) },
    });
  }

  async delete(readingId: string, id: string): Promise<void> {
    const question = await this.assertQuestionExists(readingId, id);
    // Borrar una pregunta no deja huella en `updatedAt`; se toca la lectura para que
    // las apps offline vean el cambio en su siguiente sincronización.
    await this.prisma.$transaction([
      this.prisma.question.delete({ where: { id } }),
      // Las posteriores suben un puesto: la numeración de la lectura sigue siendo 1..N sin huecos.
      this.prisma.question.updateMany({
        where: { readingId, order: { gt: question.order } },
        data: { order: { decrement: 1 } },
      }),
      this.prisma.reading.update({ where: { id: readingId }, data: { updatedAt: new Date() } }),
    ]);
  }

  async approve(readingId: string, id: string) {
    const question = await this.assertQuestionExists(readingId, id);

    if (question.status === 'APPROVED') {
      throw new ValidationError('La pregunta ya está aprobada');
    }

    return this.prisma.question.update({ where: { id }, data: { status: 'APPROVED' } });
  }

  /** Siguiente número de la lectura: una pregunta nueva va al final (1 si no hay ninguna). */
  private async nextOrder(readingId: string): Promise<number> {
    const last = await this.prisma.question.findFirst({
      where: { readingId },
      orderBy: { order: 'desc' },
      select: { order: true },
    });
    return (last?.order ?? 0) + 1;
  }

  private async assertReadingExists(readingId: string): Promise<void> {
    const reading = await this.prisma.reading.findFirst({
      where: { id: readingId, deletedAt: null },
    });
    if (!reading) {
      throw new NotFoundError(`Lectura con ID ${readingId} no encontrada`);
    }
  }

  private async assertReadingVisible(readingId: string, role: UserRole): Promise<void> {
    const reading = await this.prisma.reading.findFirst({
      where: { id: readingId, deletedAt: null },
    });

    if (!reading || (role !== UserRole.ADMIN && reading.status !== 'PUBLISHED')) {
      throw new NotFoundError(`Lectura con ID ${readingId} no encontrada`);
    }
  }

  private async assertQuestionExists(readingId: string, id: string) {
    const question = await this.prisma.question.findFirst({ where: { id, readingId } });
    if (!question) {
      throw new NotFoundError(`Pregunta con ID ${id} no encontrada`);
    }
    return question;
  }
}
