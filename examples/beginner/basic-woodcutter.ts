// Beginner 2: chop nearby trees and drop the logs.
// This deliberately avoids banking so the control flow stays small.
import {
    defineBot,
    Execution,
    Game,
    Inventory,
    LoopingBot,
    Locs,
    Traversal
} from '@rs2b0t/api';


class BasicWoodcutter extends LoopingBot {
    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame() && Game.sceneReady(), 0);
        this.log('Basic woodcutter started');
    }

    async loop(): Promise<void> {
        // Drop logs first so the backpack never fills up.
        const logs = Inventory.first('Logs');
        if (logs) {
            const before = Inventory.count('Logs');
            await logs.interact('Drop');
            await Execution.delayUntil(() => Inventory.count('Logs') < before, 3000);
            return;
        }

        const tree = Locs.query()
            .name('Tree', 'Oak', 'Willow', 'Yew')
            .action('Chop down')
            .within(12)
            .nearest();

        if (!tree) {
            await Execution.delayTicks(2);
            return;
        }

        // interact() does not walk for you. Walk into reach first.
        if (tree.distance() > 1) {
            const reached = await Traversal.walkTo(tree.tile(), { radius: 1, timeoutMs: 15000 });
            if (!reached) return;
        }

        const before = Inventory.count('Logs');
        await tree.interact('Chop down');
        await Execution.delayUntil(() => Inventory.count('Logs') > before, 8000);
    }
}

export default defineBot({
    name: 'Basic Woodcutter',
    description: 'Chops the nearest tree and drops the logs.',
    version: '1.0.0',
    category: 'Woodcutting',
    tags: ['beginner', 'woodcutting'],
    create: () => new BasicWoodcutter()
});


