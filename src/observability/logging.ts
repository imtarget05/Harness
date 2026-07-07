export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: Record<string, unknown>;
}

export interface Logger {
  debug(message: string, context?: Record<string, unknown>): void;
  info(message: string, context?: Record<string, unknown>): void;
  warn(message: string, context?: Record<string, unknown>): void;
  error(message: string, context?: Record<string, unknown>): void;
  entries(): LogEntry[];
}

function createLogger(level: LogLevel): Logger {
  const entriesStore: LogEntry[] = [];

  const write = (entryLevel: LogLevel, message: string, context?: Record<string, unknown>): void => {
    const entry: LogEntry = { level: entryLevel, message, timestamp: new Date().toISOString(), context };
    entriesStore.push(entry);
    const payload = context ? `${message} ${JSON.stringify(context)}` : message;
    if (entryLevel === 'error') console.error(payload);
    else if (entryLevel === 'warn') console.warn(payload);
    else if (entryLevel === 'debug') console.debug(payload);
    else console.log(payload);
  };

  return {
    debug(message: string, context?: Record<string, unknown>) {
      write('debug', message, context);
    },
    info(message: string, context?: Record<string, unknown>) {
      write('info', message, context);
    },
    warn(message: string, context?: Record<string, unknown>) {
      write('warn', message, context);
    },
    error(message: string, context?: Record<string, unknown>) {
      write('error', message, context);
    },
    entries() {
      return [...entriesStore];
    },
  };
}

export const logger = createLogger('info');