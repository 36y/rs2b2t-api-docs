// Intermediate 6: talk to an NPC and advance a dialogue safely.
import {
    ChatDialog,
    defineBot,
    Execution,
    Game,
    LoopingBot,
    Npcs,
    Traversal
} from '@rs2b0t/api';

const NPC_NAME = 'Man';

class DialogueBot extends LoopingBot {
    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame() && Game.sceneReady(), 0);
        this.log('Dialogue bot started');
    }

    async loop(): Promise<void> {
        if (ChatDialog.isOpen()) {
            if (ChatDialog.options().length > 0) {
                // Pick the first option. In a real script, match the option text
                // that represents the outcome you actually want.
                await ChatDialog.chooseOption();
                return;
            }

            if (ChatDialog.canContinue()) {
                await ChatDialog.continue();
                return;
            }

            await Execution.delayTicks(1);
            return;
        }

        const npc = Npcs.query()
            .name(NPC_NAME)
            .action('Talk-to')
            .within(10)
            .nearest();

        if (!npc) {
            await Execution.delayTicks(3);
            return;
        }

        if (npc.distance() > 1) {
            await Traversal.walkTo(npc.tile(), { radius: 1, timeoutMs: 10000 });
            return;
        }

        await npc.interact('Talk-to');
        await Execution.delayTicks(2);
    }
}

export default defineBot({
    name: 'Dialogue Bot',
    description: 'Starts a conversation and advances pages and options.',
    version: '1.0.0',
    category: 'Examples',
    tags: ['intermediate', 'dialogue'],
    create: () => new DialogueBot()
});
