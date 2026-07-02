"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
const LEVEL_ORDER = {
    verbose: 0,
    info: 1,
    warn: 2,
    error: 3,
};
// NFR-SEC-3: no PII/tenant data ever logged, even at verbose — scope+message only, data is opt-in.
class Logger {
    constructor() {
        this.minLevel = 'info';
    }
    setMinLevel(level) {
        this.minLevel = level;
    }
    verbose(scope, message, data) {
        this.write('verbose', scope, message, data);
    }
    info(scope, message, data) {
        this.write('info', scope, message, data);
    }
    warn(scope, message, data) {
        this.write('warn', scope, message, data);
    }
    error(scope, message, error) {
        this.write('error', scope, message, error);
    }
    write(level, scope, message, data) {
        if (LEVEL_ORDER[level] < LEVEL_ORDER[this.minLevel])
            return;
        const prefix = `[KH:${scope}]`;
        switch (level) {
            case 'verbose':
            case 'info':
                console.log(prefix, message, data !== null && data !== void 0 ? data : '');
                break;
            case 'warn':
                console.warn(prefix, message, data !== null && data !== void 0 ? data : '');
                break;
            case 'error':
                console.error(prefix, message, data !== null && data !== void 0 ? data : '');
                break;
        }
    }
}
exports.logger = new Logger();
//# sourceMappingURL=logger.js.map