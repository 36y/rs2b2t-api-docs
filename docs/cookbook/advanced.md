---
title: Advanced examples
---

# Advanced examples

| Example | Teaches | File |
| --- | --- | --- |
| Generic state machine | One state per loop, explicit transitions | [state-machine.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/advanced/state-machine.ts) |
| Task-based architecture | `TaskBot`, `Task.validate/execute` | [task-bot.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/advanced/task-bot.ts) |
| Recovery and retry | Bounded retries, recovery anchor | [recovery-retry.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/advanced/recovery-retry.ts) |
| Navigation + banking pattern | Reusable travel/bank helpers | [navigation-banking-pattern.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/advanced/navigation-banking-pattern.ts) |
| Statistics tracking | Events, rates and paint | [statistics-tracking.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/advanced/statistics-tracking.ts) |

## State machine shape

```ts
switch (this.state) {
    case 'chopping':
        await this.chop();
        return;
    case 'banking':
        await this.bank();
        return;
    case 'recovering':
        await this.recover();
        return;
}
```

A state machine is a tool for clarity, not a requirement. If a simple linear loop is easier to read and handles failures, keep the simple loop.

## TaskBot shape

```ts
this.add(
    { validate: () => Inventory.contains('Bones'), execute: () => bury() },
    { validate: () => this.canLoot(), execute: () => loot() },
    { validate: () => this.canAttack(), execute: () => attack() }
);
```

Task order is priority order. The first task whose `validate()` is true runs in that loop.

## Design rules

- Prefer one visible state over several booleans.
- Make each state's success condition observable.
- Keep retries bounded.
- Do not hide failure in a bare `catch`; log what happened.
- Keep private optimisation methods out of public examples.

## Next

- [Reliable scripts](/guide/reliability)
- [Troubleshooting](/troubleshooting/)
- [API reference](/api/reference/)
