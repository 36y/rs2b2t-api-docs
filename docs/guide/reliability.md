---
title: Reliable scripts
---

# Reliable scripts: state machines, errors and debugging

## Use explicit state

A long script becomes hard to reason about when everything lives in one loop. Keep a single state value and handle one state per iteration.

```ts
type State = 'gathering' | 'banking' | 'recovering';
private state: State = 'gathering';
```

Each state should answer:

- What do I need to see before leaving this state?
- What observable condition proves success?
- What is the fallback if it fails?

See the [state machine example](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/advanced/state-machine.ts).

## Bounded retries

Retry with a limit and a delay. Do not loop forever clicking the same target.

```ts
for (let attempt = 1; attempt <= 3; attempt++) {
    const ok = await Traversal.walkTo(destination, { radius: 2, timeoutMs: 30000 });
    if (ok) break;
    await Execution.delayTicks(3);
}
```

Reserve `walkResilient` for cases where retries and scene bridging are acceptable, and give it explicit attempts when you do not want an unbounded retry.

## Recovery anchors

Implement `recoveryAnchor()` with the tile the script should walk back to. The client watchdog uses it when the bot drifts away or looks stuck.

```ts
override recoveryAnchor(): Tile | null {
    return this.anchor;
}
```

## Progress and the watchdog

The watchdog can see tile movement and XP. If your script does real work that produces neither, such as reading a trade or waiting on chat, call `Execution.noteProgress()` after the work was observed. Do not call it unconditionally every loop; that turns stall detection off.

## Debugging checklist

1. Does the bundle build without TypeScript errors?
2. Does the client show the script in the library?
3. Does `onStart` log after login?
4. Is `Game.sceneReady()` true before actions?
5. Does the query return anything? Try a wider radius.
6. Did `interact` return true? If yes, what observable state did not change?
7. Is the loop cadence too fast or too slow?
8. Did a level change make loc queries empty for a tick?
9. Is the bank ready, or is the item list still loading?
10. Is a dialogue or make menu actually open?

## Logging that helps

Log the decision, not just the action:

```ts
this.log(`chopping ${tree.name} at ${tree.tile()} d=${tree.distance()}`);
```

Log the observed outcome:

```ts
this.log(gotLogs ? 'logs confirmed' : 'no logs after timeout');
```

## Maintenance

- Pin the client version you tested against.
- Re-run the API audit after upstream updates.
- Update examples and troubleshooting notes when signatures change.
- Do not copy private optimisations into public examples.

## Next

- [Troubleshooting](/troubleshooting/)
- [Observable completion](/mechanics/completion)
- [Advanced examples](/cookbook/advanced)
