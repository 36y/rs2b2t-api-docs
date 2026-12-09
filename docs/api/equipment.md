# Equipment

All methods below are exported and declared in the official public package.

```ts
Equipment.items(): InvItem[]
Equipment.contains(name: string): boolean
Equipment.equip(name: string): Promise<boolean>
Equipment.equipById(id: number): Promise<boolean>
Equipment.unequip(name: string): Promise<boolean>
```

`equipById()` is useful for two items that share a display name. Both equip methods check whether the target is already equipped, close an open bank to restore backpack Wield/Wear/Equip operations, dispatch the equipment action and wait for confirmation.

```ts
import { Equipment } from '@rs2b0t/api';

const equipped = await Equipment.equipById(1234);
if (!equipped) {
  // Missing item, unavailable equip operation, or no confirmed change.
}
```

`unequip()` removes the named worn item back to the backpack. Ensure there is space before unequipping.
