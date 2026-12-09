// Beginner 5: attack chickens and bury the bones they drop.
import {
    defineBot,
    Execution,
    Game,
    GroundItems,
    Inventory,
    LoopingBot,
    Npcs,
    Traversal
} from '@rs2b0t/api';

class ChickenFighter extends LoopingBot {
    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame() && Game.sceneReady(), 0);
        this.log('Chicken fighter started');
    }

    async loop(): Promise<void> {
        const bones = Inventory.first('Bones');
        if (bones) {
            const before = Inventory.count('Bones');
            await bones.interact('Bury');
            await Execution.delayUntil(() => Inventory.count('Bones') < before, 3000);
            return;
        }

        const groundBones = GroundItems.query().name('Bones').within(8).nearest();
        if (groundBones && !Inventory.isFull()) {
            const before = Inventory.count('Bones');
            await groundBones.interact('Take');
            await Execution.delayUntil(() => Inventory.count('Bones') > before, 5000);
            return;
        }

        if (Game.inCombat()) {
            await Execution.delayTicks(1);
            return;
        }

        const chicken = Npcs.query()
            .name('Chicken')
            .action('Attack')
            .within(10)
            .nearest();

        if (!chicken) {
            await Execution.delayTicks(2);
            return;
        }

        if (chicken.distance() > 1) {
            const reached = await Traversal.walkTo(chicken.tile(), { radius: 1, timeoutMs: 10000 });
            if (!reached) return;
        }

        await chicken.interact('Attack');
        await Execution.delayTicks(2);
    }
}

export default defineBot({
    name: 'Chicken Fighter',
    description: 'Attacks nearby chickens, loots bones and buries them.',
    version: '1.0.0',
    category: 'Combat',
    tags: ['beginner', 'combat'],
    create: () => new ChickenFighter()
});
