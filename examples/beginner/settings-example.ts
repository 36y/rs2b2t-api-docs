// Beginner 7: declare script settings and read them at runtime.
import {
    defineBot,
    Execution,
    Game,
    LoopingBot,
    type SettingsSchema
} from '@rs2b0t/api';

const settingsSchema: SettingsSchema = {
    message: {
        type: 'string',
        default: 'Hello from a setting',
        label: 'Log message',
        help: 'Printed once after login.'
    },
    ticks: {
        type: 'number',
        default: 5,
        label: 'Ticks between logs',
        min: 1,
        max: 100,
        step: 1
    },
    enabled: {
        type: 'boolean',
        default: true,
        label: 'Enable logging'
    }
};

class SettingsBot extends LoopingBot {
    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame(), 0);

        // Settings are resolved from the manifest defaults, the run panel and
        // URL overrides. Always provide a fallback for safety.
        const message = this.settings.str('message', 'Hello');
        const ticks = this.settings.num('ticks', 5);
        const enabled = this.settings.bool('enabled', true);

        this.log(`Settings loaded: message=${message} ticks=${ticks} enabled=${enabled}`);
    }

    async loop(): Promise<number> {
        if (!this.settings.bool('enabled', true)) {
            return 600;
        }

        this.log(this.settings.str('message', 'Hello from a setting'));
        return Math.max(1, this.settings.num('ticks', 5)) * 600;
    }
}

export default defineBot({
    name: 'Settings Example',
    description: 'Shows how to declare and read script settings.',
    version: '1.0.0',
    category: 'Examples',
    tags: ['beginner', 'settings'],
    settingsSchema,
    create: () => new SettingsBot()
});
