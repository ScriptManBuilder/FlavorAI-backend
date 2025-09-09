export const APP_CONSTANTS = {
  PAGINATION: {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 10,
    MAX_LIMIT: 100,
  },
  RATING: {
    MIN_VALUE: 1,
    MAX_VALUE: 5,
  },
  PASSWORD: {
    MIN_LENGTH: 6,
    SALT_ROUNDS: 12,
  },
  FILE_UPLOAD: {
    MAX_SIZE: 5 * 1024 * 1024, 
    ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  },
} as const;

export const ERROR_MESSAGES = {
  AUTH: {
    INVALID_CREDENTIALS: 'Неверные учетные данные',
    USER_EXISTS: 'Пользователь с таким email уже существует',
    UNAUTHORIZED: 'Необходима авторизация',
    FORBIDDEN: 'Нет прав доступа',
  },
  RECIPE: {
    NOT_FOUND: 'Рецепт не найден',
    ACCESS_DENIED: 'Вы можете изменять только свои рецепты',
  },
  RATING: {
    ALREADY_EXISTS: 'Вы уже оценили этот рецепт',
  },
  NOTE: {
    NOT_FOUND: 'Заметка не найдена',
    ACCESS_DENIED: 'Вы можете изменять только свои заметки',
  },
} as const;
