const { performance } = require('node:perf_hooks');
const { Orchestrator } = require('../dist/src/orchestrator');

async function runBenchmark() {
    const orchestrator = new Orchestrator();
    const samples = [
        'Generate a secure authentication flow',
        'Build a vector search pipeline',
        'Create a CLI command for task management',
        'Route a coding task to the best agent',
    ];

    const start = performance.now();
    for (const sample of samples) {
        await orchestrator.handle({ input: sample });
    }
    const duration = performance.now() - start;
    const average = duration / samples.length;

    console.log(JSON.stringify({ samples: samples.length, totalMs: duration, averageMs: average }, null, 2));

    if (average > 250) {
        throw new Error(`Benchmark regression detected: average route time ${average.toFixed(2)}ms`);
    }
}

runBenchmark().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
