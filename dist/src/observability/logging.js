"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
function createLogger(level) {
    const entriesStore = [];
    const write = (entryLevel, message, context) => {
        const entry = { level: entryLevel, message, timestamp: new Date().toISOString(), context };
        entriesStore.push(entry);
        const payload = context ? `${message} ${JSON.stringify(context)}` : message;
        if (entryLevel === 'error')
            console.error(payload);
        else if (entryLevel === 'warn')
            console.warn(payload);
        else if (entryLevel === 'debug')
            console.debug(payload);
        else
            console.log(payload);
    };
    return {
        debug(message, context) {
            write('debug', message, context);
        },
        info(message, context) {
            write('info', message, context);
        },
        warn(message, context) {
            write('warn', message, context);
        },
        error(message, context) {
            write('error', message, context);
        },
        entries() {
            return [...entriesStore];
        },
    };
}
exports.logger = createLogger('info');
