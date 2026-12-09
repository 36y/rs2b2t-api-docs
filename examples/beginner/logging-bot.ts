// Beginner 1: the smallest useful external script.
// It waits for the world, then logs once per server tick.
import { defineBot, Execution, Game, LoopingBot } from '@rs2b0t/api';

class LoggingBot extends LoopingBot {
    override async onStart(): Promise<void> {
        // Wait for login and scene load. The 0 timeout means "no timeout".
        await Execution.delayUntil(() => Game.ingame() && Game.sceneReady(), 0);
        this.log(`Logged in as ${Game.myName() ?? 'unknown'}`);
    }

    async loop(): Promise<number> {
        const tile = Game.tile();
        if (!tile) return 600;

        this.log(`tick=${Game.tick()} tile=${tile.x},${tile.z},${tile.level}`);
        // Returning 600 paces the next loop to roughly one server tick.
        return 600;
    }
}

export default defineBot({
    name: 'Logging Bot',
    description: 'Logs the local player tile once per game tick.',
    version: '1.0.0',
    category: 'Examples',
    tags: ['beginner', 'logging'],
    create: () => new LoggingBot()
});


