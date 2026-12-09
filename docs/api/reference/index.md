---
title: Generated API reference
---

# Generated API reference

Every name below is exported by the runtime `@rs2b0t/api` package and declared in its official TypeScript declaration at the pinned upstream commit. Pages are generated from `data/api/api.json`; see [coverage](/api/coverage) for the audit method.

- Runtime exports: **184**
- Public external exports: **184**
- Documented public members: **269**
- Runtime/declaration drift: **0**
- ABI-only names excluded from external docs: **11**

## Banking

[Bank](/api/reference/Bank) - [BANK_LOCATIONS](/api/reference/BANK_LOCATIONS) - [bankDistance](/api/reference/bankDistance) - [Banking](/api/reference/Banking) - [bankUnlocked](/api/reference/bankUnlocked) - [COMMON_BANK_LOOT](/api/reference/COMMON_BANK_LOOT) - [depositAllExcept](/api/reference/depositAllExcept) - [depositMatcher](/api/reference/depositMatcher) - [matchesCommonBankLoot](/api/reference/matchesCommonBankLoot) - [NEARBY_BANK_RADIUS](/api/reference/NEARBY_BANK_RADIUS) - [nearestBank](/api/reference/nearestBank) - [nearestUsableBank](/api/reference/nearestUsableBank) - [parseBankStrategy](/api/reference/parseBankStrategy) - [PERIODIC_BANK_SETTINGS](/api/reference/PERIODIC_BANK_SETTINGS) - [RANDOM_EVENT_CASKET_ID](/api/reference/RANDOM_EVENT_CASKET_ID) - [resolveBankOpenRoute](/api/reference/resolveBankOpenRoute) - [shouldBankNow](/api/reference/shouldBankNow) - [withdrawOp](/api/reference/withdrawOp)

## Bot framework

[AbstractBot](/api/reference/AbstractBot) - [BranchTask](/api/reference/BranchTask) - [LeafTask](/api/reference/LeafTask) - [LoopingBot](/api/reference/LoopingBot) - [TaskBot](/api/reference/TaskBot) - [TreeBot](/api/reference/TreeBot)

## Constants and helpers

[AL_KHARID_BANK](/api/reference/AL_KHARID_BANK) - [ALL_FISHING_GEAR_NAMES](/api/reference/ALL_FISHING_GEAR_NAMES) - [ARDOUGNE_PICKPOCKET_TARGETS](/api/reference/ARDOUGNE_PICKPOCKET_TARGETS) - [DEFAULT_RUNE](/api/reference/DEFAULT_RUNE) - [fishingRestockPlan](/api/reference/fishingRestockPlan) - [miningLocationLabel](/api/reference/miningLocationLabel) - [resolveCowLocation](/api/reference/resolveCowLocation) - [resolveFishingLocation](/api/reference/resolveFishingLocation) - [resolveMiningLocation](/api/reference/resolveMiningLocation) - [resolveWoodcuttingLocation](/api/reference/resolveWoodcuttingLocation) - [TOLL_COIN_TARGET](/api/reference/TOLL_COIN_TARGET)

## Core runtime

[apiVersion](/api/reference/apiVersion) - [defineBot](/api/reference/defineBot) - [events](/api/reference/events) - [registerScript](/api/reference/registerScript) - [SettingsStore](/api/reference/SettingsStore)

## Entities and queries

[EntityQuery](/api/reference/EntityQuery) - [GroundItem](/api/reference/GroundItem) - [GroundItems](/api/reference/GroundItems) - [Loc](/api/reference/Loc) - [Locs](/api/reference/Locs) - [Npc](/api/reference/Npc) - [Npcs](/api/reference/Npcs) - [Player](/api/reference/Player) - [Players](/api/reference/Players)

## Execution and waiting

[Execution](/api/reference/Execution)

## Gathering and automation catalogs

[acquireKeepNames](/api/reference/acquireKeepNames) - [AXE_BAR_FOR](/api/reference/AXE_BAR_FOR) - [AXE_SHOP_COSTS](/api/reference/AXE_SHOP_COSTS) - [AXE_SMITH_LEVEL](/api/reference/AXE_SMITH_LEVEL) - [axeReq](/api/reference/axeReq) - [AXES](/api/reference/AXES) - [axeShopOffers](/api/reference/axeShopOffers) - [bankHasBetterGatherTool](/api/reference/bankHasBetterGatherTool) - [bestAffordableShopTier](/api/reference/bestAffordableShopTier) - [bestAxe](/api/reference/bestAxe) - [bestFromTiers](/api/reference/bestFromTiers) - [bestHeldToolNames](/api/reference/bestHeldToolNames) - [bestOwnedTier](/api/reference/bestOwnedTier) - [bestPickaxe](/api/reference/bestPickaxe) - [bestSmithableAxe](/api/reference/bestSmithableAxe) - [BOB_VENDOR](/api/reference/BOB_VENDOR) - [boothFields](/api/reference/boothFields) - [BROKEN_AXE](/api/reference/BROKEN_AXE) - [BROKEN_PICKAXE](/api/reference/BROKEN_PICKAXE) - [buyPlansCost](/api/reference/buyPlansCost) - [canFundPlan](/api/reference/canFundPlan) - [canWieldTool](/api/reference/canWieldTool) - [CHISEL](/api/reference/CHISEL) - [COINS](/api/reference/COINS) - [coinsToWithdraw](/api/reference/coinsToWithdraw) - [COW_LOCATION_OPTIONS](/api/reference/COW_LOCATION_OPTIONS) - [COW_LOCATIONS](/api/reference/COW_LOCATIONS) - [DEFAULT_BOOTH_NAME](/api/reference/DEFAULT_BOOTH_NAME) - [DEFAULT_BOOTH_OP](/api/reference/DEFAULT_BOOTH_OP) - [ENT_LIFE_TICKS](/api/reference/ENT_LIFE_TICKS) - [ENT_NPC_IDS](/api/reference/ENT_NPC_IDS) - [entNpcOnTile](/api/reference/entNpcOnTile) - [exactTool](/api/reference/exactTool) - [FISHING_LOCATION_OPTIONS](/api/reference/FISHING_LOCATION_OPTIONS) - [FISHING_LOCATIONS](/api/reference/FISHING_LOCATIONS) - [FISHING_METHOD_OPTIONS](/api/reference/FISHING_METHOD_OPTIONS) - [FISHING_METHODS](/api/reference/FISHING_METHODS) - [FISHING_SHOP_COSTS](/api/reference/FISHING_SHOP_COSTS) - [fishingGearShopCart](/api/reference/fishingGearShopCart) - [fishingShopCost](/api/reference/fishingShopCost) - [fishingVendorFor](/api/reference/fishingVendorFor) - [FORGETFUL_BANK_ODDS](/api/reference/FORGETFUL_BANK_ODDS) - [FORGETFUL_BANK_SETTING](/api/reference/FORGETFUL_BANK_SETTING) - [GAS_ROCK_IDS](/api/reference/GAS_ROCK_IDS) - [GAS_ROCK_TICKS](/api/reference/GAS_ROCK_TICKS) - [gearKeepNames](/api/reference/gearKeepNames) - [gearLabel](/api/reference/gearLabel) - [GERRANT_ONLY_FISHING](/api/reference/GERRANT_ONLY_FISHING) - [GERRANT_VENDOR](/api/reference/GERRANT_VENDOR) - [HAMMER](/api/reference/HAMMER) - [HARRY_VENDOR](/api/reference/HARRY_VENDOR) - [hasAllTools](/api/reference/hasAllTools) - [hasFishingGear](/api/reference/hasFishingGear) - [hasToolReq](/api/reference/hasToolReq) - [isCowFieldLootTile](/api/reference/isCowFieldLootTile) - [isEntNpcId](/api/reference/isEntNpcId) - [isFishingBaitPiece](/api/reference/isFishingBaitPiece) - [KNIFE](/api/reference/KNIFE) - [locationOptions](/api/reference/locationOptions) - [MAP_SQUARE](/api/reference/MAP_SQUARE) - [MINING_LOCATION_OPTION_LABELS](/api/reference/MINING_LOCATION_OPTION_LABELS) - [MINING_LOCATION_OPTIONS](/api/reference/MINING_LOCATION_OPTIONS) - [MINING_LOCATIONS](/api/reference/MINING_LOCATIONS) - [missingFishingGear](/api/reference/missingFishingGear) - [missingToolLabels](/api/reference/missingToolLabels) - [nearestCowLocation](/api/reference/nearestCowLocation) - [NEEDLE](/api/reference/NEEDLE) - [needsTollCoins](/api/reference/needsTollCoins) - [NURMOF_VENDOR](/api/reference/NURMOF_VENDOR) - [parseToolAcquireMode](/api/reference/parseToolAcquireMode) - [PICKAXE_SHOP_COSTS](/api/reference/PICKAXE_SHOP_COSTS) - [pickaxeReq](/api/reference/pickaxeReq) - [PICKAXES](/api/reference/PICKAXES) - [pickaxeShopOffers](/api/reference/pickaxeShopOffers) - [PICKPOCKET_TARGET_NAMES](/api/reference/PICKPOCKET_TARGET_NAMES) - [PICKPOCKET_TARGETS](/api/reference/PICKPOCKET_TARGETS) - [planAxeAcquire](/api/reference/planAxeAcquire) - [planBrokenToolRepair](/api/reference/planBrokenToolRepair) - [planFishingGearAcquire](/api/reference/planFishingGearAcquire) - [planFishingGearBuys](/api/reference/planFishingGearBuys) - [planGatherToolAcquire](/api/reference/planGatherToolAcquire) - [planPickaxeAcquire](/api/reference/planPickaxeAcquire) - [resolveDestination](/api/reference/resolveDestination) - [resolveFishMethod](/api/reference/resolveFishMethod) - [resolveGatheringLocation](/api/reference/resolveGatheringLocation) - [resolveRockIds](/api/reference/resolveRockIds) - [ROCK_OPTIONS](/api/reference/ROCK_OPTIONS) - [ROCK_TYPES](/api/reference/ROCK_TYPES) - [RUNE_OPTIONS](/api/reference/RUNE_OPTIONS) - [RUNES](/api/reference/RUNES) - [sameMapSquare](/api/reference/sameMapSquare) - [shopableMissingFishingGear](/api/reference/shopableMissingFishingGear) - [shouldBootstrapTollCoins](/api/reference/shouldBootstrapTollCoins) - [spotMatchesMethod](/api/reference/spotMatchesMethod) - [surplusHeldToolNames](/api/reference/surplusHeldToolNames) - [TINDERBOX](/api/reference/TINDERBOX) - [tinderboxReq](/api/reference/tinderboxReq) - [TOOL_ACQUIRE_OPTIONS](/api/reference/TOOL_ACQUIRE_OPTIONS) - [TOOL_ACQUIRE_SETTING](/api/reference/TOOL_ACQUIRE_SETTING) - [toolAttackLevel](/api/reference/toolAttackLevel) - [toolKeepNames](/api/reference/toolKeepNames) - [toolKitLabel](/api/reference/toolKitLabel) - [toolRestockPlan](/api/reference/toolRestockPlan) - [toolsNeedingEquip](/api/reference/toolsNeedingEquip) - [VARROCK_ANVIL_BANK](/api/reference/VARROCK_ANVIL_BANK) - [VARROCK_ANVIL_STAND](/api/reference/VARROCK_ANVIL_STAND) - [WALK_DESTINATIONS](/api/reference/WALK_DESTINATIONS) - [WALK_OPTIONS](/api/reference/WALK_OPTIONS) - [WHIRLPOOL_IDS](/api/reference/WHIRLPOOL_IDS) - [withBaitTarget](/api/reference/withBaitTarget) - [WOODCUTTING_LOCATION_OPTIONS](/api/reference/WOODCUTTING_LOCATION_OPTIONS) - [WOODCUTTING_LOCATIONS](/api/reference/WOODCUTTING_LOCATIONS)

## Inventory and equipment

[Equipment](/api/reference/Equipment) - [Inventory](/api/reference/Inventory) - [InvItem](/api/reference/InvItem) - [Special](/api/reference/Special)

## Item acquisition

[AcquireTask](/api/reference/AcquireTask) - [hasAll](/api/reference/hasAll) - [held](/api/reference/held)

## Low-level reader

[reader](/api/reference/reader)

## Skills, dialogue, shops and quests

[ChatDialog](/api/reference/ChatDialog) - [Prayer](/api/reference/Prayer) - [Quests](/api/reference/Quests) - [Shop](/api/reference/Shop) - [Skills](/api/reference/Skills) - [Trade](/api/reference/Trade)

## World and navigation

[Area](/api/reference/Area) - [DirectNavigator](/api/reference/DirectNavigator) - [Game](/api/reference/Game) - [NAV_PURE_WALK](/api/reference/NAV_PURE_WALK) - [NAV_WITH_TELES](/api/reference/NAV_WITH_TELES) - [Reachability](/api/reference/Reachability) - [Tile](/api/reference/Tile) - [Traversal](/api/reference/Traversal)

## Types and interfaces

[WorldTile](/api/reference/WorldTile) - [MeleeCombatStyle](/api/reference/MeleeCombatStyle) - [CombatModeLabel](/api/reference/CombatModeLabel) - [CombatStyleResolution](/api/reference/CombatStyleResolution) - [Interactable](/api/reference/Interactable) - [Locatable](/api/reference/Locatable) - [BankItemSnapshot](/api/reference/BankItemSnapshot) - [BankObjectAccess](/api/reference/BankObjectAccess) - [BankStrategy](/api/reference/BankStrategy) - [BankDestination](/api/reference/BankDestination) - [BankTriggerState](/api/reference/BankTriggerState) - [OpenBankOpts](/api/reference/OpenBankOpts) - [BankOpenRoute](/api/reference/BankOpenRoute) - [QuestStatus](/api/reference/QuestStatus) - [TradeItem](/api/reference/TradeItem) - [WalkOptions](/api/reference/WalkOptions) - [WalkResilientOptions](/api/reference/WalkResilientOptions) - [ReachOptions](/api/reference/ReachOptions) - [ArrivalProbe](/api/reference/ArrivalProbe) - [ChatLine](/api/reference/ChatLine) - [EventMap](/api/reference/EventMap) - [SettingsBag](/api/reference/SettingsBag) - [LoopCadence](/api/reference/LoopCadence) - [Task](/api/reference/Task) - [ItemSource](/api/reference/ItemSource) - [ItemNeed](/api/reference/ItemNeed) - [TreeNode](/api/reference/TreeNode) - [SettingType](/api/reference/SettingType) - [SettingDef](/api/reference/SettingDef) - [SettingsSchema](/api/reference/SettingsSchema) - [BotManifestInput](/api/reference/BotManifestInput) - [BotManifest](/api/reference/BotManifest) - [BankRequirement](/api/reference/BankRequirement) - [BankLocation](/api/reference/BankLocation) - [ToolTier](/api/reference/ToolTier) - [ToolReq](/api/reference/ToolReq) - [ToolRestockStep](/api/reference/ToolRestockStep) - [ToolAcquireMode](/api/reference/ToolAcquireMode) - [ToolVendor](/api/reference/ToolVendor) - [ShopOffer](/api/reference/ShopOffer) - [ToolAcquirePlan](/api/reference/ToolAcquirePlan) - [AcquireWorld](/api/reference/AcquireWorld) - [FishingVendorNear](/api/reference/FishingVendorNear) - [PlanFishingGearOpts](/api/reference/PlanFishingGearOpts) - [FishingGearBuyPlan](/api/reference/FishingGearBuyPlan) - [PickpocketTarget](/api/reference/PickpocketTarget) - [GatheringLocation](/api/reference/GatheringLocation) - [FishingLocation](/api/reference/FishingLocation) - [MiningLocation](/api/reference/MiningLocation) - [WoodcuttingLocation](/api/reference/WoodcuttingLocation) - [FishingGearPiece](/api/reference/FishingGearPiece) - [FishingMethod](/api/reference/FishingMethod) - [WalkDestination](/api/reference/WalkDestination) - [CowLocation](/api/reference/CowLocation) - [RuneRoute](/api/reference/RuneRoute) - [RuneType](/api/reference/RuneType)

## Events

| Event | Payload |
| --- | --- |
| `script.finish` | `script.finish` |
| `tick` | `tick: { tick: number };` |
| `chat.message` | `chat.message` |
| `skill.xp` | `skill.xp` |
| `skill.level` | `skill.level` |
| `inventory.changed` | `inventory.changed` |
| `varp.changed` | `varp.changed` |

Subscribe with `this.on(...)` inside a bot, or `events.on(...)` outside one. Bot-scoped subscriptions are removed on stop.
