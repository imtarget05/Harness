"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StateMachine = void 0;
class StateMachine {
    constructor() {
        this.states = new Map();
    }
    addState(state) {
        this.states.set(state.name, state);
    }
    async start(initialStateName) {
        let state = this.states.get(initialStateName);
        if (!state)
            throw new Error(`State ${initialStateName} not found`);
        const visited = new Set();
        while (state) {
            if (visited.has(state.name)) {
                throw new Error(`State machine loop detected at ${state.name}`);
            }
            visited.add(state.name);
            this.current = state;
            if (state.onEnter)
                await state.onEnter();
            const result = state.transition ? await state.transition(undefined) : undefined;
            if (state.onExit)
                await state.onExit();
            state = result ? this.states.get(result) : undefined;
        }
    }
}
exports.StateMachine = StateMachine;
