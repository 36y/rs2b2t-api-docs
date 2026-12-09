// Advanced 1: a small explicit state machine.
// The state is a single value; every loop handles exactly one state and then
// returns. This keeps long-running scripts easy to reason about.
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

type State = 'chopping' | 'banking' | 'recovering';

class StateMachineWoodcutter extends LoopingBot {
    private state: State = 'chopping';
    private anchor: Tile | null = null;

    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame() && Game.sceneReady(), 0);
        const here = Game.tile();
        if (here) this.anchor = new Tile(here.x, here.z, here.level);
        this.log('State machine started in state=chopping');
    }

    override recoveryAnchor(): Tile | null {
        return this.anchor;
    }

    async loop(): Promise<void> {
        switch (this.state) {
            case 'chopping':
                await this.chop();
                return;
            case 'banking':
                await this.bank();
                return;
            case 'recovering':
                await this.recover();
                return;
        }
    }

    private transition(next: State): void {
        if (this.state === next) return;
        this.log(`state ${this.state} -> ${next}`);
        this.state = next;
    }

    private async chop(): Promise<void> {
        if (Inventory.isFull()) {
            this.transition('banking');
            return;
        }

        const tree = Locs.query()
            .name('Tree', 'Oak', 'Willow', 'Yew')
            .action('Chop down')
            .within(14)
            .nearest();

        if (!tree) {
            this.transition('recovering');
            return;
        }

        if (tree.distance() > 1) {
            await Traversal.walkTo(tree.tile(), { radius: 1, timeoutMs: 15000 });
            return;
        }

        const before = Inventory.count('Logs');
        await tree.interact('Chop down');
        const gotLogs = await Execution.delayUntil(() => Inventory.count('Logs') > before, 8000);
        if (!gotLogs) this.log('No logs yet; staying in chopping');
    }

    private async bank(): Promise<void> {
        const ok = await Banking.bankNearest({
            deposit: depositAllExcept(['Bronze axe', 'Iron axe', 'Steel axe']),
            returnTo: this.anchor ?? undefined,
            log: message => this.log(message)
        });

        if (ok) this.transition('recovering');
        else this.log('Bank failed; staying in banking');
    }

    private async recover(): Promise<void> {
        if (this.anchor) {
            const reached = await Traversal.walkTo(this.anchor, { radius: 4, timeoutMs: 30000 });
            if (!reached) {
                await Execution.delayTicks(5);
                return;
            }
        }
        this.transition('chopping');
    }
}

export default defineBot({
    name: 'State Machine Woodcutter',
    description: 'A compact chopping/banking/recovery state machine.',
    version: '1.0.0',
    category: 'Woodcutting',
    tags: ['advanced', 'state-machine', 'woodcutting'],
    create: () => new StateMachineWoodcutter()
});
