# Interview guide

## 60-second answer

The case is replayability of agent runs. A useful replay fixture records the
exact orchestration/version, input, tool output or mock, timeout, and result
hash. The system must distinguish deterministic replay from a live-provider
run and explicitly mark nondeterministic steps.

## Questions

- What can be replayed? A pinned local fixture whose external steps are
  replaced or recorded.
- What should not be claimed? Same-hardware model quality, live provider
  determinism, or an exact result for an unavailable external service.
- What is the first implementation step? Find the real execution entry point
  and identify all nondeterministic boundaries.
