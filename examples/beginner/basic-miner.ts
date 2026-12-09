// Beginner 3: mine rocks and drop the ore.
import {
    defineBot,
    Execution,
    Game,
    Inventory,
    LoopingBot,
    Locs,
    Traversal
} from '@rs2b0t/api';

const ORE_NAMES = [
    'Clay', 'Copper ore', 'Tin ore', 'Iron ore', 'Silver ore',
    'Coal', 'Gold ore', 'Mithril ore', 'Adamantite ore', 'Runite ore'
];

class BasicMiner extends LoopingBot {
    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame() && Game.sceneReady(), 0);
        this.log('Basic miner started');
    }

    async loop(): Promise<void> {
        // Drop any ore we are carrying.
        for (const name of ORE_NAMES) {
            const ore = Inventory.first(name);
            if (ore) {
                const before = Inventory.count(name);
                await ore.interact('Drop');
                await Execution.delayUntil(() => Inventory.count(name) < before, 3000);
                return;
            }
        }

        const rock = Locs.query()
            .name('Rocks')
            .action('Mine')
            .within(12)
            .nearest();

        if (!rock) {
            await Execution.delayTicks(2);
            return;
        }

        if (rock.distance() > 1) {
            const reached = await Traversal.walkTo(rock.tile(), { radius: 1, timeoutMs: 15000 });
            if (!reached) return;
        }

        await rock.interact('Mine');
        // Mining is not instant; wait for an ore to appear in the pack.
        await Execution.delayUntil(
            () => ORE_NAMES.some(name => Inventory.contains(name)),
            8000
        );
    }
}

export default defineBot({
    name: 'Basic Miner',
    description: 'Mines the nearest rocks and drops the ore.',
    version: '1.0.0',
    category: 'Mining',
    tags: ['beginner', 'mining'],
    create: () => new BasicMiner()
});
