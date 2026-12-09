// Intermediate 2: fishing with banking.
import {
    Banking,
    defineBot,
    depositAllExcept,
    Execution,
    Game,
    Inventory,
    LoopingBot,
    Npcs,
    Tile,
    Traversal
} from '@rs2b0t/api';

const KEEP = [
    'Small fishing net', 'Fishing rod', 'Fly fishing rod', 'Harpoon',
    'Lobster pot', 'Fishing bait', 'Feather'
];

class BankingFisher extends LoopingBot {
    private anchor: Tile | null = null;

    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame() && Game.sceneReady(), 0);
        const here = Game.tile();
        if (here) this.anchor = new Tile(here.x, here.z, here.level);
        this.log('Banking fisher started');
    }

    override recoveryAnchor(): Tile | null {
        return this.anchor;
    }

    async loop(): Promise<void> {
        if (Inventory.isFull()) {
            const returnTo = this.anchor ?? undefined;
            const opened = await Banking.bankNearest({
                deposit: depositAllExcept(KEEP),
                returnTo,
                log: message => this.log(message)
            });
            if (!opened) await Execution.delayTicks(5);
            return;
        }

        const spot = Npcs.query()
            .name('Fishing spot')
            .within(14)
            .where(npc => npc.actions().some(action => /Net|Bait|Lure|Cage|Harpoon/i.test(action)))
            .nearest();

        if (!spot) {
            if (this.anchor) await Traversal.walkTo(this.anchor, { radius: 4, timeoutMs: 30000 });
            await Execution.delayTicks(2);
            return;
        }

        if (spot.distance() > 1) {
            await Traversal.walkTo(spot.tile(), { radius: 1, timeoutMs: 15000 });
            return;
        }

        const action = spot.actions().find(a => /Net|Bait|Lure|Cage|Harpoon/i.test(a));
        if (!action) return;

        const before = Inventory.used();
        await spot.interact(action);
        await Execution.delayUntil(() => Inventory.used() > before, 8000);
    }
}

export default defineBot({
    name: 'Banking Fisher',
    description: 'Fishes and banks the catch when the inventory fills.',
    version: '1.0.0',
    category: 'Fishing',
    tags: ['intermediate', 'fishing', 'banking'],
    create: () => new BankingFisher()
});
