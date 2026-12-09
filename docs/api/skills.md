# Skills and Prayer

## Skills

```ts
Skills.index(name: string): number
Skills.level(name: string): number
Skills.effective(name: string): number
Skills.xp(name: string): number
Skills.hpFraction(): number
```

`level()` is the base level; `effective()` includes boosts and drains. `hpFraction()` is effective divided by base hitpoints and returns 1 when stat data is unreadable.

## Prayer (now public)

`Prayer` is exported by the official `@rs2b0t/api` runtime and declared in `index.d.ts`:

```ts
Prayer.points(): number
Prayer.max(): number
Prayer.full(): boolean
Prayer.known(name: string): boolean
Prayer.available(name: string): boolean
Prayer.active(name: string): boolean
Prayer.set(name: string, on: boolean): Promise<boolean>
Prayer.clear(): Promise<void>
```

`known()` checks whether the API recognises a prayer name. `available()` checks the prayer's level requirement and remaining points. `set()` toggles a prayer and waits for state confirmation, so always await it.

```ts
import { Prayer } from '@rs2b0t/api';

if (Prayer.available('Protect from Magic') && !Prayer.active('Protect from Magic')) {
  const enabled = await Prayer.set('Protect from Magic', true);
  if (!enabled) this.log('Prayer toggle not confirmed');
}
```

The prayer implementation supports toggling through the loaded prayer overlay even if that side tab is not currently selected. `clear()` disables draining prayers.
