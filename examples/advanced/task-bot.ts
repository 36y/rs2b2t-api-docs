// Advanced 2: task-based architecture with TaskBot.
// The first task whose validate() is true runs; put urgent tasks first.
import {
    defineBot,
    Execution,
    Game,
    GroundItems,
    Inventory,
    Npcs,
    TaskBot,
    Traversal,
    type Task
} from '@rs2b0t/api';

class ChickenTaskBot extends TaskBot {
    override onStart(): void {
        const buryBones: Task = {
            label: 'bury bones',
            validate: () => Inventory.contains('Bones'),
            execute: async () => {
                const bones = Inventory.first('Bones');
                if (!bones) return;
                const before = Inventory.count('Bones');
                await bones.interact('Bury');
                await Execution.delayUntil(() => Inventory.count('Bones') < before, 3000);
            }
        };

        const lootBones: Task = {
            label: 'loot bones',
            validate: () => !Inventory.isFull() && GroundItems.query().name('Bones').within(8).exists(),
            execute: async () => {
                const bones = GroundItems.query().name('Bones').within(8).nearest();
                if (!bones) return;
                const before = Inventory.count('Bones');
                await bones.interact('Take');
                await Execution.delayUntil(() => Inventory.count('Bones') > before, 5000);
            }
        };

        const attackChicken: Task = {
            label: 'attack chicken',
            validate: () => !Game.inCombat() && Npcs.query().name('Chicken').action('Attack').within(10).exists(),
            execute: async () => {
                const chicken = Npcs.query().name('Chicken').action('Attack').within(10).nearest();
                if (!chicken) return;
                if (chicken.distance() > 1) {
                    await Traversal.walkTo(chicken.tile(), { radius: 1, timeoutMs: 10000 });
                    return;
                }
                await chicken.interact('Attack');
                await Execution.delayTicks(2);
            }
        };

        this.add(buryBones, lootBones, attackChicken);
    }

}

export default defineBot({
    name: 'Chicken Task Bot',
    description: 'TaskBot example that buries, loots and attacks in priority order.',
    version: '1.0.0',
    category: 'Combat',
    tags: ['advanced', 'taskbot', 'combat'],
    create: () => new ChickenTaskBot()
});


