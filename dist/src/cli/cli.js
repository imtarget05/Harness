"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseCliArgs = parseCliArgs;
exports.main = main;
/**
 * CLI entrypoint implemented with built-in argument parsing to avoid
 * runtime dependency on a command framework.
 */
const orchestrator_1 = require("../orchestrator");
function parseCliArgs(argv) {
    const options = {};
    for (let index = 0; index < argv.length; index += 1) {
        const arg = argv[index];
        if (arg === '--help' || arg === '-h') {
            options.help = true;
            continue;
        }
        if (arg === '--task' || arg === '-t') {
            options.task = argv[index + 1];
            index += 1;
        }
    }
    return options;
}
async function main(argv = process.argv.slice(2)) {
    const options = parseCliArgs(argv);
    if (options.help) {
        console.log('Harness CLI');
        console.log('Usage: harness --task "Describe the task"');
        return;
    }
    const task = options.task ?? argv.filter((arg) => !arg.startsWith('-')).join(' ') ?? 'demo task';
    const orchestrator = new orchestrator_1.Orchestrator();
    const result = await orchestrator.handle({ input: task });
    console.log(JSON.stringify(result, null, 2));
}
if (require.main === module) {
    main().catch((error) => {
        console.error(error);
        process.exitCode = 1;
    });
}
