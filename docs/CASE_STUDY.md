# Case study: deterministic agent-run replay

## Problem

The repository is an agent execution/orchestration platform. A run is difficult
to reproduce if timing, tool output, retries, or a nondeterministic step is
recorded only as a final result.

## Proposed invariant

For a pinned fixture:

```text
run A: fixture + version -> step trace + result hash
run B: same fixture + version -> same trace/result hash
```

The runner should explicitly mark timeout, external nondeterminism, and
unavailable steps instead of presenting the run as reproducible.

## Scope

This repository needs a source audit before claiming a replay feature. The
case is contingent on the actual orchestration entry points and test fixtures.
No external model or paid service was used for this checkpoint.
