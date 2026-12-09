# Quests

The official external API exposes:

```ts
type QuestStatus = 'notStarted' | 'inProgress' | 'complete' | 'unknown';

Quests.all(): { name: string; status: QuestStatus }[]
Quests.status(name: string): QuestStatus
Quests.points(): number
Quests.journal(name: string): Promise<string[]>
```

`journal()` is **public and declared** on the current upstream `main`; no type cast is required.

```ts
import { Quests } from '@rs2b0t/api';

if (Quests.status('Some Quest') === 'inProgress') {
  const lines = await Quests.journal('Some Quest');
  // Parse current journal text for the relevant stage.
}
```

The quest list gives coarse status via its display colour; `unknown` means the list is unavailable or unreadable. `journal()` opens a visible main modal, so prefer a cheaper inventory or interface-state check when it provides the same proof. Avoid polling a quest journal on every frame.
