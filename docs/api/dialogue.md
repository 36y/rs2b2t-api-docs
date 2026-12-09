# Dialogue and make menus

The current official external package declares the full `ChatDialog` helper surface:

```ts
ChatDialog.isOpen(): boolean
ChatDialog.canContinue(): boolean
ChatDialog.continue(): Promise<boolean>
ChatDialog.options(): string[]
ChatDialog.chooseOption(match?: string): Promise<boolean>
ChatDialog.isMakeMenu(): boolean
ChatDialog.makeProducts(): string[]
ChatDialog.make(match?: string): Promise<boolean>
ChatDialog.makeOne(match?: string): Promise<boolean>
ChatDialog.texts(): string[]
ChatDialog.makeX(match: string, count: number): Promise<boolean>
ChatDialog.isMainMakePanel(): boolean
ChatDialog.mainMakeProducts(): string[]
ChatDialog.makeFromPanel(match: string, op?: string): Promise<boolean>
ChatDialog.makeFromPanelMax(match: string): Promise<boolean>
```

`continue()` waits for the current dialogue page to change; `chooseOption()` matches option text. `texts()` returns rendered dialogue lines, including NPC messages.

`make()` prefers the largest fixed quantity the menu offers. `makeOne()` explicitly picks Make-1 without opening a count dialog; `makeX()` uses the count dialog and waits for it to close.

## Main-modal make panels

Some interfaces (including fletching and smithing) are main panels rather than chat-style make menus:

```ts
import { ChatDialog } from '@rs2b0t/api';

if (ChatDialog.isMainMakePanel()) {
  const products = ChatDialog.mainMakeProducts();
  if (products.length > 0) {
    await ChatDialog.makeFromPanelMax(products[0]);
  }
}
```

All these methods are **fully declared on the inspected official main**. Older local `ChatDialog as typeof ...` type casts are unnecessary with the current package types.
