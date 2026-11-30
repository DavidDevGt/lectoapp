-- Idempotencia del envío de quizzes desde la app offline-first: el cliente genera
-- un id por intento y reintenta con el mismo id hasta recibir el acuse.
ALTER TABLE "quiz_attempts" ADD COLUMN "clientAttemptId" TEXT;

-- Postgres admite varios NULL en un índice único: los intentos antiguos o enviados
-- sin id (clientes online) no colisionan entre sí.
CREATE UNIQUE INDEX "quiz_attempts_userId_clientAttemptId_key" ON "quiz_attempts"("userId", "clientAttemptId");
