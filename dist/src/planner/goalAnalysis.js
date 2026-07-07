"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeGoal = analyzeGoal;
const GOAL_STOP_WORDS = new Set([
    'the', 'a', 'an', 'and', 'or', 'to', 'of', 'for', 'with', 'by', 'in', 'on', 'at', 'from', 'into', 'via', 'using', 'use', 'build', 'create', 'make', 'run', 'provide', 'support', 'enable'
]);
function analyzeGoal(input) {
    const tokens = tokenize(input);
    const goals = new Set();
    for (let index = 0; index < tokens.length; index += 1) {
        const token = tokens[index];
        if (token.length < 3 || GOAL_STOP_WORDS.has(token)) {
            continue;
        }
        const previous = tokens[index - 1];
        const next = tokens[index + 1];
        if (token.endsWith('ing') || token.endsWith('ed') || previous === 'to' || previous === 'should' || next === 'pipeline' || next === 'flow') {
            goals.add(token);
        }
    }
    const orderedGoals = Array.from(goals);
    return {
        goals: orderedGoals,
        confidence: orderedGoals.length === 0 ? 0.1 : Math.min(1, 0.35 + orderedGoals.length * 0.15),
    };
}
function tokenize(value) {
    return value
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter(Boolean);
}
