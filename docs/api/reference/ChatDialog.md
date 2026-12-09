---
title: ChatDialog
---

# ChatDialog

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">15 members</span></div>

Chat modals: dialogue pages, option lists, and make-x menus.

## Signature

```ts
ChatDialog: { isOpen(): boolean; canContinue(): boolean; continue(): Promise<boolean>; options(): string[]; chooseOption(match?: string): Promise<boolean>; isMakeMenu(): boolean; makeProducts(): string[]; make(match?: string): Promise<boolean>; makeOne(match?: string): Promise<boolean>; texts(): string[]; makeX(match: string, count: number): Promise<boolean>; isMainMakePanel(): boolean; mainMakeProducts(): string[]; makeFromPanel(match: string, op?: string): Promise<boolean>; makeFromPanelMax(match: string): Promise<boolean>; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `isOpen` | `isOpen(): boolean;` | A chat modal is open (dialog, make-x, ...). |
| `canContinue` | `canContinue(): boolean;` | A "Click here to continue" button is up. |
| `continue` | `continue(): Promise<boolean>;` | Press continue and wait for the dialog page to change. |
| `options` | `options(): string[];` | Selectable option lines in the current dialog (text only). |
| `chooseOption` | `chooseOption(match?: string): Promise<boolean>;` | Pick the option whose text contains `match` (or the first). |
| `isMakeMenu` | `isMakeMenu(): boolean;` | A "What would you like to make?" skill-multi menu is open. |
| `makeProducts` | `makeProducts(): string[];` | Product names offered by the open make menu. |
| `make` | `make(match?: string): Promise<boolean>;` | In a make menu, pick the product whose name contains `match` (or the first) at the largest fixed quantity offered (prefer 10). |
| `makeOne` | `makeOne(match?: string): Promise<boolean>;` | In a make menu, pick Make-1 for the product whose name contains `match` (or the first). Never opens the Make-X count dialog. |
| `texts` | `texts(): string[];` | The lines currently rendered in the chat modal, including the NPC's. |
| `makeX` | `makeX(match: string, count: number): Promise<boolean>;` | Click Make-X for the product whose name contains `match` and type `count`; waits for the count dialog to open and close. |
| `isMainMakePanel` | `isMainMakePanel(): boolean;` | A main-modal make panel (the fletching/smithing kind) is open. |
| `mainMakeProducts` | `mainMakeProducts(): string[];` | Product names on the open main-modal make panel. |
| `makeFromPanel` | `makeFromPanel(match: string, op?: string): Promise<boolean>;` | On the main-modal panel, click `op` (default its first op) for the product whose name contains `match`; resolves when the modal changes. |
| `makeFromPanelMax` | `makeFromPanelMax(match: string): Promise<boolean>;` | On the main-modal panel, pick the largest Make op for the product whose name contains `match`. |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[Prayer](/api/reference/Prayer) - [Quests](/api/reference/Quests) - [Shop](/api/reference/Shop) - [Skills](/api/reference/Skills) - [Trade](/api/reference/Trade)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
