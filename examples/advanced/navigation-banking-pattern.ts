// Advanced 4: reusable navigation + banking helpers.
// Keep travel policy in one place so multiple scripts use the same rules.
import {
    Banking,
    defineBot,
    depositAllExcept,
    Execution,
    Game,
    Inventory,
    LoopingBot,
    Tile,
    Traversal
} from '@rs2b0t/api';

interface BankTripOptions {
    keep: string[];
    returnTo: Tile | null;
    log: (message: string) => void;
}

async function runBankTrip(options: BankTripOptions): Promise<boolean> {
    const opened = await Banking.bankNearest({
        deposit: depositAllExcept(options.keep),
        returnTo: options.returnTo ?? undefined,
        log: options.log
    });
    if (!opened) options.log('bank trip did not open/complete');
    return opened;
}

async function travelTo(tile: Tile, log: (message: string) => void): Promise<boolean> {
    const ok = await Traversal.walkResilient(tile, {
        radius: 3,
        attempts: 3,
        timeoutMs: 90000,
        log
    });
    if (!ok) log(`could not reach ${tile.x},${tile.z}`);
    return ok;
}

class ReusableBankingBot extends LoopingBot {
    private anchor: Tile | null = null;
    private banks = 0;

    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame() && Game.sceneReady(), 0);
        Traversal.preload();
        const tile = Game.tile();
        if (tile) this.anchor = new Tile(tile.x, tile.z, tile.level);
        this.log('Reusable banking example started');
    }

    override recoveryAnchor(): Tile | null {
        return this.anchor;
    }

    async loop(): Promise<number> {
        if (!this.anchor) return 600;

        if (!Inventory.isFull()) {
            // Stand-in for gathering work. Travel back to the anchor.
            await travelTo(this.anchor, message => this.log(message));
            return 3000;
        }

        const ok = await runBankTrip({
            keep: ['Bronze axe', 'Iron axe', 'Steel axe', 'Coins'],
            returnTo: this.anchor,
            log: message => this.log(message)
        });

        if (ok) {
            this.banks++;
            this.log(`bank trips completed: ${this.banks}`);
        }

        return 3000;
    }
}

export default defineBot({
    name: 'Reusable Banking Pattern',
    description: 'Shows reusable bank-trip and travel helpers.',
    version: '1.0.0',
    category: 'Examples',
    tags: ['advanced', 'navigation', 'banking'],
    create: () => new ReusableBankingBot()
});
