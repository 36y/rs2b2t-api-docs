// Beginner 4: fish at a nearby fishing spot and drop the catch.
import {
    defineBot,
    Execution,
    Game,
    Inventory,
    LoopingBot,
    Npcs,
    Traversal
} from '@rs2b0t/api';

const FISH_NAMES = [
    'Raw shrimps', 'Raw anchovies', 'Raw sardine', 'Raw herring',
    'Raw trout', 'Raw salmon', 'Raw pike', 'Raw tuna', 'Raw lobster',
    'Raw swordfish', 'Raw shark'
];

class BasicFisher extends LoopingBot {
    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame() && Game.sceneReady(), 0);
        this.log('Basic fisher started');
    }

    async loop(): Promise<void> {
        for (const name of FISH_NAMES) {
            const fish = Inventory.first(name);
            if (fish) {
                const before = Inventory.count(name);
                await fish.interact('Drop');
                await Execution.delayUntil(() => Inventory.count(name) < before, 3000);
                return;
            }
        }

        const spot = Npcs.query()
            .name('Fishing spot')
            .within(12)
            .where(npc => npc.actions().some(action => /Net|Bait|Lure|Cage|Harpoon/i.test(action)))
            .nearest();

        if (!spot) {
            await Execution.delayTicks(2);
            return;
        }

        if (spot.distance() > 1) {
            const reached = await Traversal.walkTo(spot.tile(), { radius: 1, timeoutMs: 15000 });
            if (!reached) return;
        }

        const action = spot.actions().find(a => /Net|Bait|Lure|Cage|Harpoon/i.test(a));
        if (!action) return;

        const before = Inventory.items().length;
        await spot.interact(action);
        await Execution.delayUntil(
            () => Inventory.items().length > before || FISH_NAMES.some(name => Inventory.contains(name)),
            8000
        );
    }
}

export default defineBot({
    name: 'Basic Fisher',
    description: 'Fishes at the nearest fishing spot and drops the catch.',
    version: '1.0.0',
    category: 'Fishing',
    tags: ['beginner', 'fishing'],
    create: () => new BasicFisher()
});
