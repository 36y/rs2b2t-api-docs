# Settings and manifests

## Manifest

```ts
interface BotManifestInput {
  name: string;
  description?: string;
  version?: string;
  category?: string;
  tags?: string[];
  settingsSchema?: SettingsSchema;
  create(): AbstractBot;
}
```

Normal registration:

```ts
export default defineBot({
  name: 'My Bot',
  category: 'Mining',
  create: () => new MyBot()
});
```

`defineBot()` is the normal external-script entry point and returns the validated `BotManifest` that should be default-exported.

The package also declares the lower-level imperative helper:

```ts
registerScript(manifest, origin?): void
```

The current runtime implementation actually returns its internal `ScriptMeta` registration object. That return type is not represented by the package declaration and `ScriptMeta` is not part of the normal external package surface, so external scripts should not depend on the return value.

## Setting types

```ts
type SettingType =
  | 'boolean'
  | 'number'
  | 'string'
  | 'string[]'
  | 'tile';
```

Declared package definition:

```ts
interface SettingDef {
  type: SettingType;
  default: unknown;
  label?: string;
  min?: number;
  max?: number;
  step?: number;
  color?: boolean;
  optionsFrom?: 'loadouts' | 'priceBooks';
  csvToggle?: string;
  selectionMode?: 'includeExclude';
  optionStatuses?: () => Record<string, 'complete' | 'incomplete' | 'unknown'>;
  help?: string;
  options?: string[];
  optionLabels?: Record<string, string>;
  group?: string;
  showIf?: { key: string; anyOf: string[] };
}
```

### Presentation fields

The current public declaration includes the following presentation fields. Their meanings are:

- `step` — step size for numeric/range controls, such as `0.05` for an opacity setting.
- `color` — render a freeform string setting with a colour picker and hex field.
- `optionsFrom` — refresh options from player data when the parameters modal opens; currently `loadouts` or `priceBooks`.
- `csvToggle` — for `string[]`, switch to a CSV textarea when the named setting has the value `csv`.

These fields are fully declared on official main.

## Reading settings

Every bot receives `this.settings` with:

```ts
bool(key, fallback?)
num(key, fallback?)
str(key, fallback?)
list(key, fallback?)
tile(key, fallback)
raw()
```

## SettingsStore

Public external persistence API:

```ts
export const SettingsStore: {
    saved(name: string, key: string): string | undefined;
    save(name: string, key: string, rawString: string): void;
    onChange(listener: (name: string, key: string, value: string) => void): () => void;
    displayString(name: string, key: string, def: SettingDef): string;
    resolve(name: string, schema: SettingsSchema): Record<string, unknown>;
    globalBag(): SettingsBag;
    isUrlOverride(name: string, key: string): boolean;
    clear(name: string, key: string): void;
}
```

```ts
import { SettingsStore } from '@rs2b0t/api';
SettingsStore.save('My Bot', 'target', 'Iron rocks');
const saved = SettingsStore.saved('My Bot', 'target');
const unsubscribe = SettingsStore.onChange((name, key, value) => {
  // Observe changes.
});
unsubscribe();
```

Use `this.settings` for resolved run parameters and `globalBag()` for resolved Global settings.
