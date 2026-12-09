# Shops

The official external package exposes:

```ts
Shop.isOpen(): boolean
Shop.open(npcName: string): Promise<boolean>
Shop.stock(): { name: string; count: number; slot: number }[]
Shop.buy(name: string, n: number): Promise<number>
Shop.buyById(id: number, n: number): Promise<number>
Shop.sell(name: string, n: number): Promise<number>
Shop.sellAll(name: string): Promise<number>
Shop.close(): Promise<void>
```

`open()` requires the NPC already to be nearby; it does not navigate to the shopkeeper. Purchases and sales return the number **actually** moved, which may be smaller than requested.

```ts
import { Shop } from '@rs2b0t/api';

const bought = await Shop.buyById(428, 1);
const sold = await Shop.sellAll('Oak longbow');
```

`buyById()` is useful where shop inventory contains two objects sharing one display name. `sellAll()` sells all matching inventory items with the implementation's batching and counts actual successful transfers.

## Batching

The current source uses available 10/5/1 shop operations in bounded batches, then confirms backpack change and advances through observed ticks. Prefer one full-quantity request rather than splitting a 50-item purchase into repeated small script loops.

## Narrow signature drift: optional sell selector

Official implementation supports a third optional `pick` predicate for `sell` and a second optional `pick` for `sellAll` to disambiguate noted/unnoted same-name backpack slots. The published declarations omit those optional parameters.

To use this implementation-specific extension while keeping the other types intact:

```ts
type PickSlot = (item: { id: number; count: number; slot: number }) => boolean;
const ShopWithSelector = Shop as typeof Shop & {
  sell(name: string, count: number, pick?: PickSlot): Promise<number>;
  sellAll(name: string, pick?: PickSlot): Promise<number>;
};
```

Only these optional selector signatures need a cast; `buyById` and standard `sellAll(name)` are fully declared.
