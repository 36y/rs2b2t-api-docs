// Intermediate 7: walk to a configurable destination.
import {
    defineBot,
    Execution,
    Game,
    LoopingBot,
    Tile,
    Traversal,
    type SettingsSchema
} from '@rs2b0t/api';

const settingsSchema: SettingsSchema = {
    destination: {
        type: 'tile',
        default: new Tile(3208, 3219, 0),
        label: 'Destination tile'
    },
    radius: {
        type: 'number',
        default: 2,
        label: 'Arrival radius',
        min: 0,
        max: 10,
        step: 1
    }
};

class NavigationBot extends LoopingBot {
    private arrived = false;

    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame() && Game.sceneReady(), 0);
        // Warm the navigation worker before the first long walk.
        Traversal.preload();
        this.log('Navigation bot started');
    }

    async loop(): Promise<number> {
        if (this.arrived) return 600;

        const destination = this.settings.tile('destination', new Tile(3208, 3219, 0));
        const radius = Math.max(0, this.settings.num('radius', 2));

        const here = Game.tile();
        if (here && new Tile(here.x, here.z, here.level).distanceTo(destination) <= radius) {
            this.arrived = true;
            this.log('Arrived at the destination');
            return 600;
        }

        const ok = await Traversal.walkTo(destination, {
            radius,
            timeoutMs: 60000,
            log: message => this.log(message)
        });

        if (!ok) this.log('Walk did not complete; retrying next loop');
        return ok ? 600 : 3000;
    }
}

export default defineBot({
    name: 'Navigation Example',
    description: 'Walks to a tile selected in the settings panel.',
    version: '1.0.0',
    category: 'Navigation',
    tags: ['intermediate', 'navigation'],
    settingsSchema,
    create: () => new NavigationBot()
});
