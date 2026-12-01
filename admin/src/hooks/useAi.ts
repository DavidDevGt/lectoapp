import { useMutation, useQueryClient } from '@tanstack/react-query';
import { aiService } from '../services/ai.service';
import { questionKeys } from './useQuestions';
import { readingKeys } from './useReadings';
import { QuestionType } from '../types/api';

export function useGenerateQuestions(readingId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ count, type }: { count?: number; type?: QuestionType }) =>
      aiService.generateQuestions(readingId, count, type),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: questionKeys.byReading(readingId) });
      queryClient.invalidateQueries({ queryKey: readingKeys.all });
    },
  });
}
