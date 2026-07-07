/**
 * State‑machine executor placeholder.
 * Simple finite‑state machine that transitions based on step results.
 */
export interface State {
  name: string;
  onEnter?: () => Promise<void>;
  onExit?: () => Promise<void>;
  transition?: (result: unknown) => string | undefined | Promise<string | undefined>;
}

export class StateMachine {
  private states = new Map<string, State>();
  private current?: State;

  addState(state: State): void {
    this.states.set(state.name, state);
  }

  async start(initialStateName: string): Promise<void> {
    let state = this.states.get(initialStateName);
    if (!state) throw new Error(`State ${initialStateName} not found`);
    const visited = new Set<string>();
    while (state) {
      if (visited.has(state.name)) {
        throw new Error(`State machine loop detected at ${state.name}`);
      }
      visited.add(state.name);
      this.current = state;
      if (state.onEnter) await state.onEnter();
      const result: string | undefined = state.transition ? await state.transition(undefined) : undefined;
      if (state.onExit) await state.onExit();
      state = result ? this.states.get(result) : undefined;
    }
  }
}