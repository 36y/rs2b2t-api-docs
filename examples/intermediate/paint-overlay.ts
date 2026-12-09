// Intermediate 9: draw a small status overlay with the Canvas 2D context.
import {
    defineBot,
    Execution,
    Game,
    Inventory,
    LoopingBot
} from '@rs2b0t/api';

class PaintBot extends LoopingBot {
    private started = Date.now();
    private loops = 0;

    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame(), 0);
        this.log('Paint example started');
    }

    async loop(): Promise<number> {
        this.loops++;
        return 600;
    }

    override onPaint(ctx: CanvasRenderingContext2D): void {
        const seconds = Math.max(1, Math.round((Date.now() - this.started) / 1000));
        const tile = Game.tile();
        const lines = [
            'Paint Example',
            `loops ${this.loops} | ${Math.round(this.loops / seconds * 60)}/min`,
            `tile ${tile ? `${tile.x},${tile.z},${tile.level}` : 'not loaded'}`,
            `items ${Inventory.used()}/28`
        ];

        ctx.font = '12px monospace';
        ctx.textBaseline = 'top';

        const width = Math.max(...lines.map(line => ctx.measureText(line).width)) + 16;
        const height = lines.length * 16 + 12;

        ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
        ctx.fillRect(8, 8, width, height);

        ctx.fillStyle = '#e5e7eb';
        lines.forEach((line, index) => ctx.fillText(line, 16, 14 + index * 16));
    }
}

export default defineBot({
    name: 'Paint Example',
    description: 'Draws loop count, tile and inventory usage on the overlay.',
    version: '1.0.0',
    category: 'Examples',
    tags: ['intermediate', 'paint'],
    create: () => new PaintBot()
});
