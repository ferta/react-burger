import type { SerializedError } from '@reduxjs/toolkit';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

const DEFAULT_ERROR_MESSAGE = 'Не удалось выполнить запрос. Попробуйте ещё раз.';

export const getRequestErrorMessage = (
  error: FetchBaseQueryError | SerializedError | undefined,
  fallback = DEFAULT_ERROR_MESSAGE
): string => {
  if (!error) {
    return fallback;
  }

  if ('status' in error) {
    if (error.status === 'CUSTOM_ERROR') {
      return error.error;
    }

    return typeof error.status === 'number'
      ? `Ошибка запроса: ${error.status}`
      : fallback;
  }

  return error.message ?? fallback;
};
