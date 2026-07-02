export type LogLevel = 'verbose' | 'info' | 'warn' | 'error';

export interface ILogger {
  verbose(scope: string, message: string, data?: unknown): void;
  info(scope: string, message: string, data?: unknown): void;
  warn(scope: string, message: string, data?: unknown): void;
  error(scope: string, message: string, error?: unknown): void;
}

const LEVEL_ORDER: Record<LogLevel, number> = {
  verbose: 0,
  info: 1,
  warn: 2,
  error: 3,
};

// NFR-SEC-3: no PII/tenant data ever logged, even at verbose — scope+message only, data is opt-in.
class Logger implements ILogger {
  private minLevel: LogLevel = 'info';

  public setMinLevel(level: LogLevel): void {
    this.minLevel = level;
  }

  public verbose(scope: string, message: string, data?: unknown): void {
    this.write('verbose', scope, message, data);
  }

  public info(scope: string, message: string, data?: unknown): void {
    this.write('info', scope, message, data);
  }

  public warn(scope: string, message: string, data?: unknown): void {
    this.write('warn', scope, message, data);
  }

  public error(scope: string, message: string, error?: unknown): void {
    this.write('error', scope, message, error);
  }

  private write(level: LogLevel, scope: string, message: string, data?: unknown): void {
    if (LEVEL_ORDER[level] < LEVEL_ORDER[this.minLevel]) return;
    const prefix = `[KH:${scope}]`;
    switch (level) {
      case 'verbose':
      case 'info':
        console.log(prefix, message, data ?? '');
        break;
      case 'warn':
        console.warn(prefix, message, data ?? '');
        break;
      case 'error':
        console.error(prefix, message, data ?? '');
        break;
    }
  }
}

export const logger: ILogger & { setMinLevel(level: LogLevel): void } = new Logger();
