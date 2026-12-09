# Weapon special attacks

`Special` is a **public external API**: it is exported by `@rs2b0t/api`, installed in the client ABI, and declared in `packages/rs2b0t-api/index.d.ts`.

The API reads and arms weapon special attacks. It does **not** select a combat target or perform an attack: once armed, the next eligible attack consumes the special according to game mechanics.

## Available methods

```ts
Special.energy(): number
Special.armed(): boolean
Special.wielded(): string
Special.cost(weaponName: string): number | null
Special.ready(weaponName: string): boolean
Special.barComponent(): number
Special.arm(): Promise<boolean>
Special.disarm(): Promise<boolean>
```

- `energy()` uses the client's **0–1000** scale (100 means 10%).
- `armed()` reports whether a special is queued for the next attack.
- `wielded()` returns the worn weapon name, or an empty string when unarmed.
- `cost(name)` returns the supported weapon's energy cost; `null` means the implementation has no cost entry for it.
- `ready(name)` checks the specified weapon's cost against current energy. It does not check target validity or whether the special bar is usable.
- `barComponent()` returns the current weapon's special-bar component or `-1` when unavailable.
- `arm()` presses the special bar and confirms the armed state within two server ticks. It returns `false` if the bar cannot be used or confirmation fails.

## Example

```ts
import { Special } from '@rs2b0t/api';

const weapon = Special.wielded();
if (weapon && Special.ready(weapon) && !Special.armed()) {
  const armed = await Special.arm();
  if (armed) {
    // Select and attack a target separately using normal combat APIs.
  }
}
```

## Known special-cost entries

The current implementation includes dragon dagger (including poison variant), longsword, mace, spear variants, halberd, rune claws, rune thrownaxe, magic shortbow and magic longbow. These are implementation-defined; do not assume all weapons with specials are represented.

## Source and compatibility

Verified against `src/bot/api/combat/Special.ts`, `src/bot/runtime/abi.ts`, `packages/rs2b0t-api/index.js`, and `packages/rs2b0t-api/index.d.ts` on official `rs2b2t/rs2b0t` main. The source also contains the `SA_MAX_ENERGY` constant, but that constant is not an external `@rs2b0t/api` export.

`disarm()` requests cancellation of an armed special and returns a boolean confirmation.
