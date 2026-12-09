// Intermediate 1: woodcutting with banking.
// Keeps an axe, banks logs when the pack is full, then returns to the trees.
import {
    Banking,
    defineBot,
    depositAllExcept,
    Execution,
    Game,
    Inventory,
    LoopingBot,
    Locs,
    Tile,
    Traversal
} from '@rs2b0t/api';

class BankingWoodcutter extends LoopingBot {
    private anchor: Tile | null = null;

    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame() && Game.sceneReady(), 0);
        const here = Game.tile();
        if (here) this.anchor = new Tile(here.x, here.z, here.level);
        this.log('Banking woodcutter started');
    }

    override recoveryAnchor(): Tile | null {
        return this.anchor;
    }

    async loop(): Promise<void> {
        if (Inventory.isFull()) {
            await this.bankLogs();
            return;
        }

        const tree = Locs.query()
            .name('Tree', 'Oak', 'Willow', 'Yew')
            .action('Chop down')
            .within(14)
            .nearest();

        if (!tree) {
            if (this.anchor) await Traversal.walkTo(this.anchor, { radius: 4, timeoutMs: 30000 });
            await Execution.delayTicks(2);
            return;
        }

        if (tree.distance() > 1) {
            await Traversal.walkTo(tree.tile(), { radius: 1, timeoutMs: 15000 });
            return;
        }

        const before = Inventory.count('Logs');
        await tree.interact('Chop down');
        await Execution.delayUntil(() => Inventory.count('Logs') > before, 8000);
    }

    private async bankLogs(): Promise<void> {
        const returnTo = this.anchor ?? undefined;
        const opened = await Banking.bankNearest({
            deposit: depositAllExcept(['Bronze axe', 'Iron axe', 'Steel axe', 'Tinderbox']),
            returnTo,
            log: message => this.log(message)
        });

        if (!opened) {
            this.log('Bank trip failed; will retry');
            await Execution.delayTicks(5);
        }
    }
}

export default defineBot({
    name: 'Banking Woodcutter',
    description: 'Banks logs when the inventory fills, then returns to the trees.',
    version: '1.0.0',
    category: 'Woodcutting',
    tags: ['intermediate', 'woodcutting', 'banking'],
    create: () => new BankingWoodcutter()
});
