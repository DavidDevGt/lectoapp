import React from 'react';
import { StyleSheet } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';
import { buildSubmitProgressResult } from '../../test/fixtures';
import { fonts } from '../../theme/colors';
import { CelebrationModal } from '../CelebrationModal';
import type { SubmitProgressResult } from '../../types/api';

function resultWith(
  score: number,
  totalQuestions: number,
  passed: boolean,
  overrides: Partial<SubmitProgressResult> = {},
): SubmitProgressResult {
  const base = buildSubmitProgressResult();
  return {
    ...base,
    attempt: {
      ...base.attempt,
      score,
      totalQuestions,
      passed,
      percentage: Math.round((score / totalQuestions) * 100),
    },
    ...overrides,
  };
}

function renderModal(result: SubmitProgressResult, handlers = { onClose: jest.fn(), onRetry: jest.fn() }) {
  return render(<CelebrationModal visible result={result} {...handlers} />);
}

// Las líneas son decorativas: el texto «Subrayaste N ideas» lleva la información.
const HIDDEN = { includeHiddenElements: true };

describe('CelebrationModal', () => {
  it('should render nothing when there is no result', () => {
    const { toJSON } = render(
      <CelebrationModal visible result={null} onClose={jest.fn()} onRetry={jest.fn()} />,
    );
    expect(toJSON()).toBeNull();
  });

  it('should inform what was understood instead of praising when the reading is completed', () => {
    const { getByRole, getByText, queryByText } = renderModal(resultWith(3, 4, true));
    expect(getByRole('header', { name: 'Completaste la lectura' })).toBeTruthy();
    expect(getByText('Entendiste la idea central.')).toBeTruthy();
    expect(queryByText(/excelente|trabajo|aprob/i)).toBeNull();
  });

  it('should underline one idea per correct answer, at most five', () => {
    const three = renderModal(resultWith(3, 4, true));
    expect(three.getAllByTestId('idea-line', HIDDEN)).toHaveLength(3);
    expect(three.getByText('Subrayaste 3 ideas')).toBeTruthy();
    three.unmount();

    const many = renderModal(resultWith(8, 8, true));
    expect(many.getAllByTestId('idea-line', HIDDEN)).toHaveLength(5);
  });

  it('should say one idea in singular and draw no lines when none was understood', () => {
    const one = renderModal(resultWith(1, 4, false));
    expect(one.getByText('Subrayaste 1 idea')).toBeTruthy();
    one.unmount();

    const none = renderModal(resultWith(0, 4, false));
    expect(none.queryAllByTestId('idea-line', HIDDEN)).toHaveLength(0);
    expect(none.queryByText(/Subrayaste/)).toBeNull();
  });

  it('should invite to review, with the needed score and no failure language, when below 70 percent', () => {
    const { getByRole, getByText, queryByText } = renderModal(resultWith(5, 8, false));
    expect(getByRole('header', { name: 'Revisemos la lectura' })).toBeTruthy();
    expect(getByText('Lograste 5 de 8. Para completar esta lectura necesitas 6.')).toBeTruthy();
    expect(getByText('Relee el texto y vuelve cuando quieras.')).toBeTruthy();
    expect(queryByText(/buen intento|aprobar|reprob|fall|!/i)).toBeNull();
  });

  it('should show points only as information after the fact', () => {
    const { getByText, queryByText } = renderModal(resultWith(3, 4, true));
    expect(getByText('+100 puntos · 450 en total')).toBeTruthy();
    expect(queryByText(/ganar puntos|aprueba/i)).toBeNull();
  });

  it('should not announce points as a goal when the attempt is below 70 percent', () => {
    const base = buildSubmitProgressResult();
    const { queryByText } = renderModal(
      resultWith(1, 4, false, {
        rewards: { ...base.rewards, pointsEarned: 0 },
        progress: { ...base.progress, completed: false },
      }),
    );
    expect(queryByText(/puntos/i)).toBeNull();
  });

  it('should name the new tramo when the student moves up', () => {
    const base = buildSubmitProgressResult();
    const { getByText } = renderModal(
      resultWith(4, 4, true, { rewards: { ...base.rewards, levelUp: true, newLevel: 'INTERMEDIATE' } }),
    );
    expect(getByText('Pasaste al tramo 2 de 5 · Intermedio')).toBeTruthy();
  });

  it('should use the section typography for the title without bold weight', () => {
    const { getByRole } = renderModal(resultWith(3, 4, true));
    const style = StyleSheet.flatten(getByRole('header', { name: 'Completaste la lectura' }).props.style);
    expect(style.fontFamily).toBe(fonts.display);
    expect(style.fontWeight).toBeUndefined();
  });

  it('should offer continue when completed and retry or return when not', () => {
    const onClose = jest.fn();
    const onRetry = jest.fn();
    const done = renderModal(resultWith(3, 4, true), { onClose, onRetry });
    fireEvent.press(done.getByRole('button', { name: 'Continuar mi ruta' }));
    expect(onClose).toHaveBeenCalledTimes(1);
    done.unmount();

    const notYet = renderModal(resultWith(1, 4, false), { onClose, onRetry });
    fireEvent.press(notYet.getByRole('button', { name: 'Reintentar cuestionario' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
    fireEvent.press(notYet.getByRole('button', { name: 'Volver a la ruta' }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});
