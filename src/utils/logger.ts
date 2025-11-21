// 简易日志工具，后续可替换为Sentry等
export const logger = {
  info: (message: string, context?: Record<string, unknown>) => {
    if (__DEV__) {
      // eslint-disable-next-line no-console
      console.log(`[INFO] ${message}`, context ?? '');
    }
  },
  error: (message: string, error?: unknown) => {
    // eslint-disable-next-line no-console
    console.error(`[ERROR] ${message}`, error);
  },
};

