-- Renumera las preguntas de cada lectura como 1..N sin huecos ni ceros.
-- Antes, borrar una pregunta no renumeraba y las creadas a mano quedaban en 0.
-- El orden relativo se conserva: se ordena por el valor actual y, a igualdad, por antigüedad.
UPDATE questions AS q
SET "order" = ranked.new_order
FROM (
  SELECT id,
         ROW_NUMBER() OVER (PARTITION BY "readingId" ORDER BY "order" ASC, "createdAt" ASC, id ASC) AS new_order
  FROM questions
) AS ranked
WHERE q.id = ranked.id
  AND q."order" <> ranked.new_order;
