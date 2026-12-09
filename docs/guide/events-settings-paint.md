---
title: Events, settings and paint
---

# Events, settings and paint overlays

## Settings

Declare a `settingsSchema` in the manifest and read values through `this.settings`:

```ts
const settingsSchema: SettingsSchema = {
    food: { type: 'string', default: 'Trout', label: 'Food' },
    eatAt: { type: 'number', default: 50, min: 1, max: 99, label: 'Eat below HP %' },
    bury: { type: 'boolean', default: true, label: 'Bury bones' }
};

export default defineBot({
    name: 'Example',
    settingsSchema,
    create: () => new ExampleBot()
});
```

```ts
const food = this.settings.str('food', 'Trout');
const eatAt = this.settings.num('eatAt', 50);
const bury = this.settings.bool('bury', true);
```

Always pass a fallback. Settings can come from the manifest default, the run panel or a URL override.

## Events

Inside a bot, use `this.on(...)`. Subscriptions are removed when the bot stops.

```ts
this.on('skill.xp', event => {
    this.xp += event.delta;
});

this.on('inventory.changed', event => {
    if (event.id === -1 && event.previousId !== -1) {
        this.log('a slot was emptied');
    }
});
```

Event callbacks run mid-frame. Keep them small: set a flag, update a counter or log. Do the actual game work in `loop()`.

Outside a bot, `events.on(name, cb)` returns an unsubscribe function. Use `events.off` if you manage the subscription yourself.

## Paint overlays

`onPaint(ctx)` receives a normal Canvas 2D context. Draw a simple panel:

```ts
override onPaint(ctx: CanvasRenderingContext2D): void {
    ctx.font = '12px monospace';
    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    ctx.fillRect(8, 8, 220, 48);
    ctx.fillStyle = '#e5e7eb';
    ctx.fillText(`xp: ${this.xp}`, 16, 26);
    ctx.fillText(`tile: ${Game.tile()?.toString() ?? 'loading'}`, 16, 44);
}
```

Paint is display-only. Do not trigger game actions from `onPaint`.

## Related examples

- [Settings example](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/beginner/settings-example.ts)
- [Event subscription example](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/beginner/event-subscription.ts)
- [Paint overlay example](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/intermediate/paint-overlay.ts)
- [Statistics tracking example](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/advanced/statistics-tracking.ts)
