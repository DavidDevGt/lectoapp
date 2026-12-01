import { describe, it, expect, vi, beforeEach } from 'vitest';

const mocks = vi.hoisted(() => ({ apiRequest: vi.fn() }));

vi.mock('./api-client', () => ({ apiRequest: mocks.apiRequest }));

const { aiService } = await import('./ai.service');

describe('aiService.generateQuestions', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.apiRequest.mockResolvedValue([]);
  });

  it('should request 5 multiple choice questions by default', async () => {
    await aiService.generateQuestions('r1');

    expect(mocks.apiRequest).toHaveBeenCalledWith('/ai/generate', {
      method: 'POST',
      body: { readingId: 'r1', count: 5, type: 'MULTIPLE_CHOICE' },
    });
  });

  it('should send the requested question type', async () => {
    await aiService.generateQuestions('r1', 3, 'TRUE_FALSE');

    expect(mocks.apiRequest).toHaveBeenCalledWith('/ai/generate', {
      method: 'POST',
      body: { readingId: 'r1', count: 3, type: 'TRUE_FALSE' },
    });
  });
});
