// Intermediate 3: basic production using an item on scenery.
// Cooking raw fish on a range is the same "use item on object" flow used by
// many processing skills.
import {
    ChatDialog,
    defineBot,
    Execution,
    Game,
    Inventory,
    LoopingBot,
    Locs,
    Traversal
} from '@rs2b0t/api';

const RAW_FISH = [
    'Raw shrimps', 'Raw anchovies', 'Raw sardine', 'Raw herring',
    'Raw trout', 'Raw salmon', 'Raw pike', 'Raw tuna', 'Raw lobster',
    'Raw swordfish', 'Raw shark'
];

class CookingBot extends LoopingBot {
    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame() && Game.sceneReady(), 0);
        this.log('Cooking bot started');
    }

    async loop(): Promise<void> {
        const raw = Inventory.items().find(item => item.name !== null && RAW_FISH.includes(item.name));
        if (!raw) {
            await Execution.delayTicks(3);
            return;
        }

        const range = Locs.query()
            .name('Range', 'Cooking range', 'Fire', 'Furnace')
            .within(8)
            .nearest();

        if (!range) {
            await Execution.delayTicks(2);
            return;
        }

        if (range.distance() > 1) {
            await Traversal.walkTo(range.tile(), { radius: 1, timeoutMs: 15000 });
            return;
        }

        const before = Inventory.count(raw.name ?? '');
        const used = await raw.useOn(range);
        if (!used) {
            this.log('Use-on was not dispatched');
            return;
        }

        // A production menu may open. Pick the first product by name match.
        if (await Execution.delayUntil(() => ChatDialog.isMakeMenu(), 3000)) {
            const products = ChatDialog.makeProducts();
            if (products.length > 0) {
                await ChatDialog.make(products[0]);
            }
        }

        await Execution.delayUntil(
            () => raw.name !== null && Inventory.count(raw.name) < before,
            10000
        );
    }
}

export default defineBot({
    name: 'Cooking Bot',
    description: 'Uses raw fish on a nearby range and handles the make menu.',
    version: '1.0.0',
    category: 'Cooking',
    tags: ['intermediate', 'production', 'cooking'],
    create: () => new CookingBot()
});
