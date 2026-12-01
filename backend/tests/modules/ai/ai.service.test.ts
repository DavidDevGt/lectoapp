import { afterEach, describe, expect, it, vi } from 'vitest';
import { AiService, formatOllamaUrl } from '../../../src/modules/ai/ai.service';
import { ExternalServiceError } from '../../../src/shared/errors';

vi.mock('../../../src/config/logger', () => ({
  logger: { warn: vi.fn(), debug: vi.fn(), error: vi.fn(), info: vi.fn() },
}));

describe('formatOllamaUrl', () => {
  it('conserva un host completo con esquema y puerto', () => {
    expect(formatOllamaUrl('http://ollama:11434')).toBe('http://ollama:11434/api/chat');
  });

  it('añade el puerto 11434 a un host HTTP que no lo declara', () => {
    // Sin esto la petición saldría al puerto 80 y fallaría con un error de
    // conexión que no menciona a Ollama por ningún lado.
    expect(formatOllamaUrl('http://192.168.1.50')).toBe('http://192.168.1.50:11434/api/chat');
  });

  it('antepone el esquema y el puerto a un host escrito a secas', () => {
    expect(formatOllamaUrl('192.168.1.50')).toBe('http://192.168.1.50:11434/api/chat');
  });

  it('respeta el puerto implícito 443 en HTTPS', () => {
    // Un Ollama tras un proxy TLS se expone en 443, no en 11434.
    expect(formatOllamaUrl('https://ollama.ejemplo.gt')).toBe(
      'https://ollama.ejemplo.gt/api/chat',
    );
  });

  it('ignora las barras finales', () => {
    expect(formatOllamaUrl('http://ollama:11434///')).toBe('http://ollama:11434/api/chat');
  });

  describe('direcciones de escucha, que no son direcciones de conexión', () => {
    // Ollama usa OLLAMA_HOST para configurar su propio servidor, así que en una
    // máquina que ejecuta Ollama la variable vale 0.0.0.0 y Docker Compose la
    // antepone al archivo .env. Antes esto producía http://0.0.0.0/api/chat.
    it.each(['0.0.0.0', 'http://0.0.0.0', '0.0.0.0:11434', 'http://0.0.0.0:11434', '::', '[::]'])(
      'sustituye %s por el destino local por defecto',
      (bindAddress) => {
        expect(formatOllamaUrl(bindAddress)).toBe('http://localhost:11434/api/chat');
      },
    );
  });

  it.each(['', '   '])('usa el destino por defecto cuando el host viene vacío (%j)', (empty) => {
    expect(formatOllamaUrl(empty)).toBe('http://localhost:11434/api/chat');
  });

  it('usa el destino por defecto cuando el host no se puede interpretar', () => {
    expect(formatOllamaUrl('http://')).toBe('http://localhost:11434/api/chat');
  });
});

describe('AiService.generateQuestionsForReading', () => {
  const buildService = (): AiService => {
    const prisma = {
      reading: { findFirst: vi.fn().mockResolvedValue({ id: 'r1', title: 'T', content: 'C', comprehensionLevel: 'LITERAL' }) },
      question: { findFirst: vi.fn().mockResolvedValue(null), create: vi.fn() },
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return new AiService(prisma as any);
  };

  it('should throw ExternalServiceError (502) when Ollama responds with an error status', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500, statusText: 'boom' }));
    const err = await buildService().generateQuestionsForReading('r1').catch((e: unknown) => e);
    expect(err).toBeInstanceOf(ExternalServiceError);
    expect((err as ExternalServiceError).statusCode).toBe(502);
    vi.unstubAllGlobals();
  });

  it('should pass an abort signal and report timeout when Ollama does not answer', async () => {
    const timeout = Object.assign(new Error('timed out'), { name: 'TimeoutError' });
    const fetchMock = vi.fn().mockRejectedValue(timeout);
    vi.stubGlobal('fetch', fetchMock);
    await expect(buildService().generateQuestionsForReading('r1')).rejects.toThrow(/sin respuesta/);
    expect(fetchMock.mock.calls[0][1].signal).toBeInstanceOf(AbortSignal);
    vi.unstubAllGlobals();
  });
});

describe('AiService: prompt y validación de lo que devuelve la IA', () => {
  const mcQuestion = (overrides: Record<string, unknown> = {}) => ({
    statement: '¿Qué buscaba la mujer en las calles?',
    type: 'MULTIPLE_CHOICE',
    options: [
      { id: 'a', text: 'A su hijo' },
      { id: 'b', text: 'Una casa' },
      { id: 'c', text: 'Agua' },
      { id: 'd', text: 'Comida' },
    ],
    correctAnswer: 'c',
    explanation: 'El texto dice que buscaba agua.',
    ...overrides,
  });
  const tfQuestion = (overrides: Record<string, unknown> = {}) => ({
    statement: 'La mujer caminaba por las calles empedradas.',
    type: 'TRUE_FALSE',
    options: [
      { id: 'true', text: 'Verdadero' },
      { id: 'false', text: 'Falso' },
    ],
    correctAnswer: 'true',
    explanation: 'El texto lo menciona.',
    ...overrides,
  });

  const build = () => {
    const create = vi.fn().mockImplementation(({ data }: { data: Record<string, unknown> }) => Promise.resolve({ id: 'q', ...data }));
    const prisma = {
      reading: {
        findFirst: vi.fn().mockResolvedValue({
          id: 'r1',
          title: 'La Llorona',
          content: 'Una mujer camina llorando por las calles empedradas.',
          comprehensionLevel: 'INFERENTIAL',
          progressionLevel: 'BEGINNER',
        }),
      },
      question: { findFirst: vi.fn().mockResolvedValue(null), create },
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return { service: new AiService(prisma as any), create };
  };

  const answer = (questions: unknown[]) => ({
    ok: true,
    json: () => Promise.resolve({ message: { content: JSON.stringify({ questions }) } }),
  });

  afterEach(() => vi.unstubAllGlobals());

  it('pide a /api/chat con mensaje de sistema, esquema JSON y parámetros conservadores', async () => {
    const fetchMock = vi.fn().mockResolvedValue(answer([mcQuestion()]));
    vi.stubGlobal('fetch', fetchMock);

    await build().service.generateQuestionsForReading('r1', 1);

    const [url, init] = fetchMock.mock.calls[0];
    const body = JSON.parse(init.body);
    expect(url).toMatch(/\/api\/chat$/);
    expect(body.messages.map((m: { role: string }) => m.role)).toEqual(['system', 'user']);
    expect(body.format.properties.questions.type).toBe('array');
    expect(body.options.temperature).toBeLessThanOrEqual(0.4);
    expect(body.options.num_ctx).toBe(4096);
    expect(body.options.num_predict).toBeLessThan(body.options.num_ctx);
  });

  it('delimita la lectura, define el nivel de la lectura y prohíbe usar información externa', async () => {
    const fetchMock = vi.fn().mockResolvedValue(answer([mcQuestion()]));
    vi.stubGlobal('fetch', fetchMock);

    await build().service.generateQuestionsForReading('r1', 1);

    const [system, user] = JSON.parse(fetchMock.mock.calls[0][1].body).messages.map((m: { content: string }) => m.content);
    expect(system).toMatch(/exclusivamente en el texto/i);
    expect(user).toContain('<lectura>');
    expect(user).toContain('Una mujer camina llorando');
    expect(user).toMatch(/inferencial/i);
    expect(user).toMatch(/se deduce/i);
    expect(user).toMatch(/no uses "todas las anteriores"/i);
  });

  it('guarda como borrador generado por IA las preguntas válidas, numeradas a continuación', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(answer([mcQuestion(), mcQuestion()])));
    const { service, create } = build();

    const result = await service.generateQuestionsForReading('r1', 2);

    expect(result).toHaveLength(2);
    expect(create.mock.calls[1][0].data).toMatchObject({ type: 'MULTIPLE_CHOICE', status: 'DRAFT', isAiGenerated: true, order: 2 });
  });

  describe('tipo de pregunta: una llamada, un tipo', () => {
    it('pide solo opción múltiple por defecto, sin mencionar verdadero/falso al modelo', async () => {
      const fetchMock = vi.fn().mockResolvedValue(answer([mcQuestion()]));
      vi.stubGlobal('fetch', fetchMock);

      await build().service.generateQuestionsForReading('r1', 1);

      const body = JSON.parse(fetchMock.mock.calls[0][1].body);
      const user: string = body.messages[1].content;
      expect(body.format.properties.questions.items.properties.type.enum).toEqual(['MULTIPLE_CHOICE']);
      expect(user).toMatch(/opción múltiple/i);
      expect(user).not.toMatch(/TRUE_FALSE|verdadero|falso/i);
    });

    it('pide solo verdadero/falso cuando se solicita, con ids true y false y sin preguntas', async () => {
      const fetchMock = vi.fn().mockResolvedValue(answer([tfQuestion()]));
      vi.stubGlobal('fetch', fetchMock);
      const { service, create } = build();

      const result = await service.generateQuestionsForReading('r1', 1, 'TRUE_FALSE');

      const body = JSON.parse(fetchMock.mock.calls[0][1].body);
      const user: string = body.messages[1].content;
      expect(body.format.properties.questions.items.properties.type.enum).toEqual(['TRUE_FALSE']);
      expect(user).toMatch(/"true"/);
      expect(user).toMatch(/afirmación/i);
      expect(user).not.toMatch(/MULTIPLE_CHOICE/);
      expect(result).toHaveLength(1);
      expect(create.mock.calls[0][0].data).toMatchObject({ type: 'TRUE_FALSE', status: 'DRAFT', isAiGenerated: true });
    });

    it('rechaza y reintenta una afirmación de verdadero/falso que termina en «?»', async () => {
      const fetchMock = vi
        .fn()
        .mockResolvedValueOnce(answer([tfQuestion({ statement: '¿La mujer caminaba por las calles empedradas?' })]))
        .mockResolvedValueOnce(answer([tfQuestion()]));
      vi.stubGlobal('fetch', fetchMock);

      const result = await build().service.generateQuestionsForReading('r1', 1, 'TRUE_FALSE');

      expect(fetchMock).toHaveBeenCalledTimes(2);
      expect(result).toHaveLength(1);
      expect(result[0]).toMatchObject({ statement: 'La mujer caminaba por las calles empedradas.' });
    });

    it('rechaza el «?» final aunque lo siga un espacio', async () => {
      vi.stubGlobal('fetch', vi.fn().mockResolvedValue(answer([tfQuestion({ statement: 'La mujer llora por las noches? ' })])));

      await expect(build().service.generateQuestionsForReading('r1', 1, 'TRUE_FALSE')).rejects.toThrow(ExternalServiceError);
    });

    it('no rechaza una pregunta de opción múltiple que termina en «?»', async () => {
      vi.stubGlobal('fetch', vi.fn().mockResolvedValue(answer([mcQuestion()])));

      const result = await build().service.generateQuestionsForReading('r1', 1);

      expect(result).toHaveLength(1);
    });

    it('descarta las preguntas de un tipo distinto al pedido y reintenta', async () => {
      const fetchMock = vi
        .fn()
        .mockResolvedValueOnce(answer([tfQuestion()]))
        .mockResolvedValueOnce(answer([mcQuestion()]));
      vi.stubGlobal('fetch', fetchMock);

      const result = await build().service.generateQuestionsForReading('r1', 1);

      expect(fetchMock).toHaveBeenCalledTimes(2);
      expect(result[0]).toMatchObject({ type: 'MULTIPLE_CHOICE' });
    });
  });

  it('reintenta cuando la primera respuesta trae una correctAnswer que no existe entre las opciones', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(answer([mcQuestion({ correctAnswer: 'z' })]))
      .mockResolvedValueOnce(answer([mcQuestion()]));
    vi.stubGlobal('fetch', fetchMock);
    const { service, create } = build();

    const result = await service.generateQuestionsForReading('r1', 1);

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(result).toHaveLength(1);
    expect(create).toHaveBeenCalledTimes(1);
  });

  it('rechaza verdadero/falso con ids a y b, que el editor no podría guardar', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      answer([tfQuestion({ options: [{ id: 'a', text: 'Verdadero' }, { id: 'b', text: 'Falso' }], correctAnswer: 'a' })]),
    );
    vi.stubGlobal('fetch', fetchMock);

    await expect(build().service.generateQuestionsForReading('r1', 1, 'TRUE_FALSE')).rejects.toThrow(ExternalServiceError);
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it('conserva las válidas si tras los reintentos solo se logró una parte', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(answer([mcQuestion(), mcQuestion({ correctAnswer: 'z' })])));
    const { service, create } = build();

    const result = await service.generateQuestionsForReading('r1', 2);

    expect(result).toHaveLength(1);
    expect(create).toHaveBeenCalledTimes(1);
  });

  it('no reintenta cuando Ollama responde con error HTTP', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: false, status: 500, statusText: 'boom' });
    vi.stubGlobal('fetch', fetchMock);

    await expect(build().service.generateQuestionsForReading('r1', 1)).rejects.toThrow(ExternalServiceError);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
