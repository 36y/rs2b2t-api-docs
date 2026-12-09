// Advanced 3: retry and recovery helpers.
// Small actions can fail because of timing, a closed door or a lost scene.
// Retry a bounded number of times, and let the watchdog walk home if needed.
import {
    defineBot,
    Execution,
    Game,
    LoopingBot,
    Tile,
    Traversal
} from '@rs2b0t/api';

async function withRetry<T>(
    label: string,
    attempts: number,
    action: () => Promise<T>,
    isSuccess: (value: T) => boolean,
    log: (message: string) => void
): Promise<T | null> {
    let last: T | null = null;
    for (let attempt = 1; attempt <= attempts; attempt++) {
        try {
            const value = await action();
            last = value;
            if (isSuccess(value)) return value;
            log(`${label}: attempt ${attempt}/${attempts} did not succeed`);
        } catch (error) {
            log(`${label}: attempt ${attempt}/${attempts} threw ${String(error)}`);
        }
        await Execution.delayTicks(2);
    }
    return last;
}

class ResilientBot extends LoopingBot {
    private home: Tile | null = null;
    private failures = 0;

    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame() && Game.sceneReady(), 0);
        const tile = Game.tile();
        if (tile) this.home = new Tile(tile.x, tile.z, tile.level);
        this.log('Resilient bot started');
    }

    override recoveryAnchor(): Tile | null {
        return this.home;
    }

    async loop(): Promise<number> {
        if (!this.home) return 600;

        const ok = await withRetry(
            'walk home',
            3,
            () => Traversal.walkTo(this.home as Tile, { radius: 3, timeoutMs: 30000 }),
            value => value === true,
            message => this.log(message)
        );

        if (ok) {
            this.failures = 0;
            return 3000;
        }

        this.failures++;
        this.log(`walk failed ${this.failures} times`);

        if (this.failures >= 3) {
            // Last resort: a resilient walk with retries and scene bridging.
            await Traversal.walkResilient(this.home, {
                radius: 3,
                attempts: 2,
                timeoutMs: 60000,
                log: message => this.log(message)
            });
            this.failures = 0;
        }

        return 3000;
    }
}

export default defineBot({
    name: 'Resilient Retry Bot',
    description: 'Demonstrates bounded retries and watchdog recovery anchors.',
    version: '1.0.0',
    category: 'Examples',
    tags: ['advanced', 'recovery', 'retry'],
    create: () => new ResilientBot()
});
