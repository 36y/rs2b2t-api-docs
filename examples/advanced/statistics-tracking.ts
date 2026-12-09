// Advanced 5: generic script statistics with events and a paint overlay.
import {
    defineBot,
    Execution,
    Game,
    LoopingBot
} from '@rs2b0t/api';

interface Stats {
    startedAt: number;
    xpBySkill: Map<string, number>;
    inventoryChanges: number;
    levels: number;
}

class StatsBot extends LoopingBot {
    private stats: Stats = {
        startedAt: Date.now(),
        xpBySkill: new Map(),
        inventoryChanges: 0,
        levels: 0
    };

    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame(), 0);

        this.on('skill.xp', event => {
            const current = this.stats.xpBySkill.get(event.name) ?? 0;
            this.stats.xpBySkill.set(event.name, current + event.delta);
        });

        this.on('skill.level', () => {
            this.stats.levels++;
        });

        this.on('inventory.changed', () => {
            this.stats.inventoryChanges++;
        });

        this.log('Statistics example started');
    }

    async loop(): Promise<number> {
        return 600;
    }

    override onPaint(ctx: CanvasRenderingContext2D): void {
        const minutes = Math.max(1, (Date.now() - this.stats.startedAt) / 60000);
        const lines = ['Statistics Example', `runtime ${minutes.toFixed(1)}m`];

        for (const [skill, xp] of this.stats.xpBySkill) {
            lines.push(`${skill}: ${xp} xp (${Math.round(xp / minutes)}/min)`);
        }

        lines.push(`levels ${this.stats.levels} | inv changes ${this.stats.inventoryChanges}`);

        ctx.font = '12px monospace';
        ctx.textBaseline = 'top';
        const width = Math.max(...lines.map(line => ctx.measureText(line).width)) + 16;
        const height = lines.length * 16 + 12;

        ctx.fillStyle = 'rgba(0, 0, 0, 0.68)';
        ctx.fillRect(8, 8, width, height);
        ctx.fillStyle = '#93c5fd';
        lines.forEach((line, index) => ctx.fillText(line, 16, 14 + index * 16));
    }

    override onStop(): void {
        const total = [...this.stats.xpBySkill.values()].reduce((sum, xp) => sum + xp, 0);
        this.log(`Stopped with ${total} total xp and ${this.stats.levels} level-ups`);
    }
}

export default defineBot({
    name: 'Statistics Tracking',
    description: 'Tracks XP, level-ups and inventory changes for the overlay.',
    version: '1.0.0',
    category: 'Examples',
    tags: ['advanced', 'statistics', 'paint'],
    create: () => new StatsBot()
});
