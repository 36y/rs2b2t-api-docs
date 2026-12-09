// Intermediate 5: equip and unequip gear using the public Equipment API.
import {
    defineBot,
    Equipment,
    Execution,
    Game,
    Inventory,
    LoopingBot
} from '@rs2b0t/api';

class EquipmentManager extends LoopingBot {
    private wantsEquipped = true;

    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame(), 0);
        this.log('Equipment manager started');
    }

    async loop(): Promise<void> {
        if (this.wantsEquipped) {
            if (Equipment.contains('Bronze axe')) {
                this.wantsEquipped = false;
                await Execution.delayTicks(2);
                return;
            }

            if (Inventory.contains('Bronze axe')) {
                const ok = await Equipment.equip('Bronze axe');
                this.log(ok ? 'Equipped bronze axe' : 'Equip failed');
                await Execution.delayTicks(2);
                return;
            }
        } else {
            if (!Equipment.contains('Bronze axe')) {
                this.wantsEquipped = true;
                await Execution.delayTicks(2);
                return;
            }

            const ok = await Equipment.unequip('Bronze axe');
            this.log(ok ? 'Unequipped bronze axe' : 'Unequip failed');
        }

        await Execution.delayTicks(5);
    }
}

export default defineBot({
    name: 'Equipment Manager',
    description: 'Toggles a bronze axe between the backpack and the worn slot.',
    version: '1.0.0',
    category: 'Examples',
    tags: ['intermediate', 'equipment'],
    create: () => new EquipmentManager()
});
