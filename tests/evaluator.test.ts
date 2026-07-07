import { judgeResponse } from '../src/evaluator/llmJudge';
import { validateResponse } from '../src/evaluator/ruleValidation';
import { evaluateWithRetry } from '../src/evaluator/retry';
import { checkHallucination } from '../src/evaluator/hallucinationCheck';

describe('evaluator utilities', () => {
    it('produces a bounded heuristic score without an LLM', async () => {
        const score = await judgeResponse('This is a structured answer with a citation [link](https://example.com)');
        expect(score).toBeGreaterThanOrEqual(0);
        expect(score).toBeLessThanOrEqual(1);
    });

    it('returns structured rule validation results', () => {
        const result = validateResponse('safe answer', ['badword']);
        expect(result.valid).toBe(true);
        expect(result.violations).toEqual([]);
    });

    it('retries evaluator work', async () => {
        let attempts = 0;
        const value = await evaluateWithRetry(async () => {
            attempts += 1;
            if (attempts < 2) {
                throw new Error('fail');
            }
            return 'done';
        }, 3);

        expect(value).toBe('done');
        expect(attempts).toBe(2);
    });

    it('flags hallucination signals', () => {
        const result = checkHallucination('This is probably fiction and maybe unsupported.');
        expect(result.safe).toBe(false);
        expect(result.signals.length).toBeGreaterThan(0);
    });
});