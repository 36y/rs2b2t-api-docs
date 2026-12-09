// Beginner 8: subscribe to game events.
// Event callbacks run mid-frame; keep them small and do work in loop().
import {
    defineBot,
    Execution,
    Game,
    LoopingBot
} from '@rs2b0t/api';

class EventBot extends LoopingBot {
    private xpGained = 0;
    private itemsChanged = 0;
    private lastChat = '';

    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame(), 0);

        this.on('skill.xp', event => {
            this.xpGained += event.delta;
        });

        this.on('inventory.changed', () => {
            this.itemsChanged++;
        });

        this.on('chat.message', event => {
            if (event.text) this.lastChat = event.text;
        });

        this.log('Event bot started');
    }

    async loop(): Promise<number> {
        this.log(`xpGained=${this.xpGained} inventoryChanges=${this.itemsChanged} lastChat=${this.lastChat || '(none)'}`);
        return 600;
    }

    override onStop(): void {
        this.log(`Stopped after ${this.xpGained} xp and ${this.itemsChanged} inventory changes`);
    }
}

export default defineBot({
    name: 'Event Subscription Example',
    description: 'Subscribes to XP, inventory and chat events.',
    version: '1.0.0',
    category: 'Examples',
    tags: ['beginner', 'events'],
    create: () => new EventBot()
});
