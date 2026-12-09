// Beginner 6: inventory housekeeping.
// Keeps a small allow-list and drops everything else one item at a time.
import {
    defineBot,
    Execution,
    Game,
    Inventory,
    LoopingBot
} from '@rs2b0t/api';

const KEEP = new Set([
    'Bronze pickaxe',
    'Iron pickaxe',
    'Steel pickaxe',
    'Bronze axe',
    'Iron axe',
    'Steel axe',
    'Tinderbox',
    'Coins'
]);

class InventoryManager extends LoopingBot {
    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame(), 0);
        this.log('Inventory manager started');
    }

    async loop(): Promise<void> {
        const junk = Inventory.items().find(item => item.name !== null && !KEEP.has(item.name));
        if (!junk) {
            await Execution.delayTicks(3);
            return;
        }

        const before = Inventory.used();
        await junk.interact('Drop');
        const dropped = await Execution.delayUntil(() => Inventory.used() < before, 3000);
        if (!dropped) {
            this.log(`Could not drop ${junk.name}; checking again next loop`);
        }
    }
}

export default defineBot({
    name: 'Inventory Manager',
    description: 'Drops items that are not on a small keep-list.',
    version: '1.0.0',
    category: 'Examples',
    tags: ['beginner', 'inventory'],
    create: () => new InventoryManager()
});
