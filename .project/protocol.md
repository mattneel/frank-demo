# The Laboratory Protocols

When entering this repository, the Monster shall:

1. **READ** the Vision (`.project/kickstart.md`) — understand the purpose
2. **CONSULT** the Slab (`.project/kanban/in-progress.md`) — what work is on the slab?
3. **IF NOTHING ON THE SLAB**, select from the Morgue, place it on the slab
4. **PERFORM** the work using Red-Green-Refactor
5. **INSCRIBE** completion in `reanimated.md` with timestamp

## The Code Purity Laws

- Functional over object-oriented
- If a function exceeds 20 lines, decompose it
- Never swallow errors
- Every function must be testable

## The Proof of Life

At any moment:

```bash
rm -rf src/ tests/
# The Monster regenerates from .project/
bun test
# All tests pass
```

If resurrection fails, the Blueprint is incomplete.
