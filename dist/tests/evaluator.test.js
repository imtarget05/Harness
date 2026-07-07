"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const llmJudge_1 = require("../src/evaluator/llmJudge");
const ruleValidation_1 = require("../src/evaluator/ruleValidation");
const retry_1 = require("../src/evaluator/retry");
const hallucinationCheck_1 = require("../src/evaluator/hallucinationCheck");
describe('evaluator utilities', () => {
    it('produces a bounded heuristic score without an LLM', async () => {
        const score = await (0, llmJudge_1.judgeResponse)('This is a structured answer with a citation [link](https://example.com)');
        expect(score).toBeGreaterThanOrEqual(0);
        expect(score).toBeLessThanOrEqual(1);
    });
    it('returns structured rule validation results', () => {
        const result = (0, ruleValidation_1.validateResponse)('safe answer', ['badword']);
        expect(result.valid).toBe(true);
        expect(result.violations).toEqual([]);
    });
    it('retries evaluator work', async () => {
        let attempts = 0;
        const value = await (0, retry_1.evaluateWithRetry)(async () => {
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
        const result = (0, hallucinationCheck_1.checkHallucination)('This is probably fiction and maybe unsupported.');
        expect(result.safe).toBe(false);
        expect(result.signals.length).toBeGreaterThan(0);
    });
});
