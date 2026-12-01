import { PrismaClient, ProgressionLevel } from '../../src/generated/prisma';
import { READINGS } from './lecturas';
import { hashPassword } from '../../src/shared/utils/password';

const prisma = new PrismaClient();

/**
 * Estudiantes de prueba. Sin ellos no se puede usar la app móvil: todas las rutas
 * de /api/progress exigen rol STUDENT, así que la cuenta de admin devuelve 403.
 */
const STUDENTS: {
  email: string;
  name: string;
  gradeLevel: string;
  currentLevel: ProgressionLevel;
  totalPoints: number;
  streak: number;
}[] = [
  {
    email: 'carlos.mendoza@estudiante.edu.gt',
    name: 'Carlos Mendoza',
    gradeLevel: '5to Primaria',
    currentLevel: 'BEGINNER',
    totalPoints: 0,
    streak: 0,
  },
  {
    email: 'lucia.ramos@estudiante.edu.gt',
    name: 'Lucía Ramos',
    gradeLevel: '6to Primaria',
    currentLevel: 'BEGINNER',
    totalPoints: 0,
    streak: 0,
  },
];

async function main(): Promise<void> {
  const adminPassword = await hashPassword('LectoAdmin2026!');

  const admin = await prisma.user.upsert({
    where: { email: 'admin@lectoapp.gt' },
    update: {},
    create: {
      email: 'admin@lectoapp.gt',
      password: adminPassword,
      name: 'Admin LectoApp',
      role: 'ADMIN',
    },
  });

  const studentPassword = await hashPassword('Estudiante123!');

  for (const student of STUDENTS) {
    await prisma.user.upsert({
      where: { email: student.email },
      // Reseteamos el bloqueo por intentos fallidos para que reejecutar el seed
      // siempre deje la cuenta de prueba utilizable.
      update: { failedLoginAttempts: 0, lockedUntil: null },
      create: {
        email: student.email,
        password: studentPassword,
        name: student.name,
        role: 'STUDENT',
        gradeLevel: student.gradeLevel,
        currentLevel: student.currentLevel,
        totalPoints: student.totalPoints,
        streak: student.streak,
      },
    });
  }

  // Lecturas de relleno de versiones anteriores del seed: se archivan con soft delete
  // (no se borran, por si ya tienen intentos de estudiantes asociados).
  await prisma.reading.updateMany({
    where: { id: { in: ['seed-literal', 'seed-inferential', 'seed-critical'] }, deletedAt: null },
    data: { deletedAt: new Date() },
  });

  for (const readingData of READINGS) {
    const reading = await prisma.reading.upsert({
      where: { id: readingData.id },
      update: {},
      create: {
        id: readingData.id,
        title: readingData.title,
        content: readingData.content,
        comprehensionLevel: readingData.comprehensionLevel,
        progressionLevel: readingData.progressionLevel,
        estimatedTimeMin: readingData.estimatedTimeMin,
        order: readingData.order,
        status: 'PUBLISHED',
        authorId: admin.id,
      },
    });

    const existingQuestions = await prisma.question.count({ where: { readingId: reading.id } });
    if (existingQuestions > 0) continue;

    await prisma.question.createMany({
      data: readingData.questions.map((question, index) => ({
        readingId: reading.id,
        statement: question.statement,
        type: question.type,
        options: question.options,
        correctAnswer: question.correctAnswer,
        explanation: question.explanation,
        order: index + 1,
        status: 'APPROVED' as const,
      })),
    });
  }

  const avatarItems = [
    { name: 'Camisa Azul', category: 'SHIRT', imageUrl: '/avatars/shirt-blue.png', price: 0, isDefault: true },
    { name: 'Camisa Roja', category: 'SHIRT', imageUrl: '/avatars/shirt-red.png', price: 0, isDefault: true },
    { name: 'Camisa Verde', category: 'SHIRT', imageUrl: '/avatars/shirt-green.png', price: 0, isDefault: true },
    { name: 'Fondo Neutro', category: 'BACKGROUND', imageUrl: '/avatars/bg-neutral.png', price: 0, isDefault: true },
    { name: 'Fondo Escuela', category: 'BACKGROUND', imageUrl: '/avatars/bg-school.png', price: 0, isDefault: true },
  ] as const;

  for (const item of avatarItems) {
    await prisma.avatarItem.upsert({
      where: { id: `seed-${item.name.toLowerCase().replace(/\s+/g, '-')}` },
      update: {},
      create: {
        id: `seed-${item.name.toLowerCase().replace(/\s+/g, '-')}`,
        name: item.name,
        category: item.category,
        imageUrl: item.imageUrl,
        price: item.price,
        isDefault: item.isDefault,
      },
    });
  }

  console.log(
    `Seed completado: admin, ${STUDENTS.length} estudiantes, ${READINGS.length} lecturas con sus preguntas y avatar items por defecto.`,
  );
  console.log('  Admin:       admin@lectoapp.gt / LectoAdmin2026!');
  for (const student of STUDENTS) {
    console.log(`  Estudiante:  ${student.email} / Estudiante123!`);
  }
}

main()
  .catch((error) => {
    console.error('Error ejecutando el seed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
