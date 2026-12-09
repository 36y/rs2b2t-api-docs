// Intermediate 8: keep a protection/stat prayer active while there are points.
import {
    defineBot,
    Execution,
    Game,
    LoopingBot,
    Prayer
} from '@rs2b0t/api';

const PRAYER_NAME = 'Thick Skin';

class PrayerBot extends LoopingBot {
    private wasActive = false;

    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame(), 0);
        if (!Prayer.known(PRAYER_NAME)) {
            this.log(`Prayer "${PRAYER_NAME}" is not known; stopping`);
            this.requestFinish('unknown prayer');
            return;
        }
        this.log('Prayer bot started');
    }

    async loop(): Promise<number> {
        if (!Prayer.available(PRAYER_NAME)) {
            await Execution.delayTicks(5);
            return 600;
        }

        if (Prayer.points() <= 0) {
            if (this.wasActive) {
                await Prayer.clear();
                this.wasActive = false;
                this.log('Prayer points are empty');
            }
            return 600;
        }

        if (!Prayer.active(PRAYER_NAME)) {
            const ok = await Prayer.set(PRAYER_NAME, true);
            this.wasActive = ok;
            this.log(ok ? `Activated ${PRAYER_NAME}` : `Could not activate ${PRAYER_NAME}`);
        }

        return 1200;
    }

    override onStop(): void {
        if (this.wasActive) {
            void Prayer.clear();
        }
    }
}

export default defineBot({
    name: 'Prayer Bot',
    description: 'Keeps a chosen prayer active while points are available.',
    version: '1.0.0',
    category: 'Prayer',
    tags: ['intermediate', 'prayer'],
    create: () => new PrayerBot()
});
