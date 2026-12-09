// Intermediate 4: buy an item from a shop.
// Shop.open() expects the keeper to be reachable already; it does not walk.
import {
    defineBot,
    Execution,
    Game,
    Inventory,
    LoopingBot,
    Npcs,
    Shop,
    Traversal
} from '@rs2b0t/api';

const KEEPER = 'Shop keeper';
const ITEM = 'Bronze axe';

class ShopBuyer extends LoopingBot {
    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame() && Game.sceneReady(), 0);
        this.log('Shop buyer started');
    }

    async loop(): Promise<void> {
        if (Shop.isOpen()) {
            await Shop.close();
            return;
        }

        const keeper = Npcs.query()
            .name(KEEPER, 'Shopkeeper', 'General store owner')
            .action('Trade')
            .within(10)
            .nearest();

        if (!keeper) {
            await Execution.delayTicks(3);
            return;
        }

        if (keeper.distance() > 2) {
            await Traversal.walkTo(keeper.tile(), { radius: 2, timeoutMs: 15000 });
            return;
        }

        const opened = await Shop.open(keeper.name ?? KEEPER);
        if (!opened) {
            this.log('Could not open the shop');
            await Execution.delayTicks(3);
            return;
        }

        const stock = Shop.stock().find(row => row.name === ITEM);
        if (!stock || stock.count <= 0) {
            this.log(`${ITEM} is out of stock`);
            await Shop.close();
            return;
        }

        if (Inventory.count('Coins') <= 0) {
            this.log('No coins in the backpack');
            await Shop.close();
            return;
        }

        const bought = await Shop.buy(ITEM, 1);
        this.log(`Bought ${bought} ${ITEM}`);
        await Shop.close();
    }
}

export default defineBot({
    name: 'Shop Buyer',
    description: 'Walks to a shopkeeper, buys one item and closes the shop.',
    version: '1.0.0',
    category: 'Shops',
    tags: ['intermediate', 'shop'],
    create: () => new ShopBuyer()
});
