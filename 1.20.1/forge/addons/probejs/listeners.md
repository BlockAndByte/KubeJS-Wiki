---
title: "Event registration and delivery"
topic_id: addon.probejs.listeners
kind: reference
addon_id: probejs
section: Addons
---

Requires [ProbeJS 7.0.0](https://modrinth.com/mod/probejs/version/oiljyqSe).

## What it does

Find an event by its group, then check the script folder and handler arguments. The first tables show the initial checks. See [additional callback checks](#additional-callback-checks) for listeners that fired in later scenarios.

## Event listener checks

Each entry used the named script folder and registered a listener without errors. **Delivered** means a non-null event reached the listener in that run. **Registered** means only the registration was verified. The supplied filter IDs are test inputs. They do not establish what triggers each event.

For `SanityEvents.trigger`, use the enum value shown below. The string `"PLAYER_HURT"` was rejected.

### AE2Events

**server · Registered**

`craftingJobCompleted(handler)`, `craftingJobStarted(handler)`, `craftingJobStopped(handler)`, `craftingJobStuck(handler)`, `craftingRequested(handler)`, `networkChanged(handler)`, `networkCreated(handler)`, `networkPowerState(handler)`, `networkRemoved(handler)`, `storageDelta(handler)`, `storageThreshold(handler)`, `terminalOpened(handler)`

**server · Delivered**

`playerMilestone(handler)`

### AE2MeteorEvent

**startup · Registered**

`terrain(handler)`

**startup · Delivered**

`create(handler)`

### AdvJSEvents

**server · Delivered**

`advancement(handler)`, `betterAdv(handler)`, `lock(handler)`

**startup · Delivered**

`trigger(handler)`

### AlloySmelterEvent

**server · Registered**

`workingTick(handler)`

### AnimationJS

**client · Registered**

`playerRenderer(handler)`

**client · Delivered**

`armRenderer(handler)`, `handRenderer(handler)`, `playerModel(handler)`

**server · Delivered**

`universalController(handler)`

### ApothEvents

**server · Registered**

`attributeChanged("kubejs:audit", handler)`, `augmentItem(handler)`, `bossSpawn(handler)`, `canReforge(handler)`, `canSocketGem(handler)`, `criticalStrike(handler)`, `dodge(handler)`, `enchantingTableStats(handler)`, `getItemSockets("kubejs:audit", handler)`, `libraryDeposit(handler)`, `libraryExtract(handler)`, `minibossSpawn(handler)`, `reforgeComplete(handler)`, `reforgeCost(handler)`, `reforgePreview(handler)`, `salvageItem(handler)`, `socketGem(handler)`, `spawnerModify(handler)`, `spawnerSpawn(handler)`

**server · Delivered**

`attributeChanged(handler)`, `enchantingStats(handler)`, `enchantmentInfo(handler)`, `getItemSockets(handler)`, `lootCategoryOverride(handler)`, `scriptedAffixes(handler)`

**startup · Registered**

`getItemSockets("kubejs:audit", handler)`

**startup · Delivered**

`enchantmentInfo(handler)`, `getItemSockets(handler)`, `lootCategoryOverride(handler)`, `scriptedAffixes(handler)`

### ArchEvents

**client · Registered**

`handleClient("kubejs:audit", handler)`

**server · Registered**

`handleServer("kubejs:audit", handler)`

**startup · Registered**

`handleStartup("kubejs:audit", handler)`

**startup · Delivered**

`registry(handler)`

### ArsEvents

**server · Registered**

`dispelPost(handler)`, `dispelPre(handler)`, `effectResolvePost(handler)`, `effectResolvePre(handler)`, `familiarSummon(handler)`, `ritualComplete(handler)`, `ritualStart(handler)`, `sourceChange(handler)`, `spellCast(handler)`, `spellCostCalc(handler)`, `spellDamagePost(handler)`, `spellDamagePre(handler)`, `spellModifier(handler)`, `spellProjectileHit(handler)`, `spellResolvePost(handler)`, `spellResolvePre(handler)`, `summon(handler)`, `summonDeath(handler)`

**server · Delivered**

`manaRegenCalc(handler)`, `maxManaCalc(handler)`

### ArsStartupEvents

**startup · Delivered**

`glyph(handler)`, `perk(handler)`, `perkSlots(handler)`, `ritual(handler)`

### BlockEntityEvents

**client · Registered**

`tick("minecraft:stone", handler)`, `tick(handler)`

**server · Registered**

`added("minecraft:stone", handler)`, `added(handler)`, `death(handler)`, `loaded("minecraft:stone", handler)`, `loaded(handler)`, `removed("minecraft:stone", handler)`, `removed(handler)`, `tick("minecraft:stone", handler)`, `tick(handler)`, `unloaded("minecraft:stone", handler)`, `unloaded(handler)`

### BotanyPotsEvents

**server · Registered**

`onCropGrow(handler)`

### CDGEvents

**client · Delivered**

`lighterSkins(handler)`

**server · Registered**

`oilAmount(handler)`

**startup · Delivered**

`molds(handler)`

### CDGKJSEvents

**server · Registered**

`oilAmount(handler)`

**startup · Delivered**

`fuelTypes(handler)`

### CapeJS

**client · Delivered**

`addCapes(handler)`

### CommonAddedEvents

**server · Registered**

`entityEnterChunk(handler)`, `entityTame(handler)`, `playerChangeDimension(handler)`, `playerClone(handler)`, `playerRespawn(handler)`

### ComputerCraftEvents

**startup · Delivered**

`peripheral(handler)`

### ConfigsEvent

**startup · Delivered**

`client(handler)`, `common(handler)`, `server(handler)`

### ContraptionEvents

**client · Registered**

`afterBlockDestroy(handler)`, `beforeBlockDestroy(handler)`, `beforeDisassemble(handler)`

**server · Registered**

`afterBlockDestroy(handler)`, `beforeBlockDestroy(handler)`, `beforeDisassemble(handler)`

### CreateEvents

**client · Delivered**

`goggleTooltip(handler)`, `tooltip(handler)`

**server · Registered**

`basinRecipeComplete(handler)`, `contraptionAssemble(handler)`, `contraptionDisassemble(handler)`, `deployerActivate(handler)`, `frogportTransfer(handler)`, `packagerSend(handler)`, `packagerUnpack(handler)`, `pipeFluidFlow(handler)`, `pipeFluidSpill(handler)`, `potatoAmmo(handler)`, `spoutFill(handler)`, `trackGraphMerge(handler)`, `trainArrive(handler)`, `trainDepart(handler)`, `trainDerail(handler)`

**server · Delivered**

`blazeBurnerFuel(handler)`, `fanProcessingRules(handler)`, `stress(handler)`

**startup · Delivered**

`armInteraction(handler)`, `boilerHeatHandler(handler)`, `contraptionBehaviour(handler)`, `displayLink(handler)`, `fanProcessing(handler)`, `inventoryIdentifier(handler)`, `itemAttribute(handler)`, `pipeFluidEffect(handler)`, `portalTrack(handler)`, `schematic(handler)`, `spoutHandler(handler)`, `stress(handler)`, `unpackingHandler(handler)`

### CucumberItemEvents

**startup · Delivered**

`modification(handler)`

### CuriosJSEvents

**client · Registered**

`attributeModifier(handler)`, `equip(handler)`, `slotModifiersUpdated(handler)`, `unequip(handler)`

**client · Delivered**

`registerRenderer(handler)`

**server · Registered**

`attributeModifier(handler)`, `change(handler)`, `dropRules(handler)`, `drops(handler)`, `equip(handler)`, `slotModifiersUpdated(handler)`, `unequip(handler)`

### EasyNPCEvents

**server · Registered**

`actionExecuted(handler)`, `dialogOpened(handler)`, `removed(handler)`, `scriptAction(handler)`, `spawned(handler)`, `stateChanged(handler)`

### EasyNPCStartupEvents

**startup · Delivered**

`registerObjective(handler)`

### EnchantJSEvent

**startup · Delivered**

`modification(handler)`

### EnderIOEvents

**startup · Delivered**

`conduits(handler)`

### EntityEvents

**server · Registered**

`spellOnCast(handler)`, `spellPreCast(handler)`

### EntityJSEvents

**server · Registered**

`addGoalSelectors("kubejs:audit", handler)`, `addGoals("kubejs:audit", handler)`, `buildBrain("kubejs:audit", handler)`, `buildBrainProvider("kubejs:audit", handler)`

**server · Delivered**

`biomeSpawns(handler)`

**startup · Delivered**

`attributes(handler)`, `createAttributes(handler)`, `modifyEntity(handler)`, `spawnPlacement(handler)`

### ExDeorumEvents

**startup · Registered**

`registry("kubejs:audit", handler)`

### FTBQuestsKubeJSEvents

**client · Registered**

`closeChapter(handler)`, `closeChapterGroup(handler)`, `closeQuest(handler)`, `openChapter(handler)`, `openChapterGroup(handler)`, `openQuest(handler)`

### Files

**server · Registered**

`directoryCreated(handler)`, `directoryDeleted(handler)`, `fileAccessDenied(handler)`, `fileBackupCreated(handler)`, `fileChanged(handler)`, `fileContentChangedSignificantly(handler)`, `fileCopied(handler)`, `fileCreated(handler)`, `fileDeleted(handler)`, `fileMoved(handler)`, `filePatternMatched(handler)`, `fileRenamed(handler)`, `fileSizeThreshold(handler)`, `fileWatchStopped(handler)`, `filesMerged(handler)`

### GTCEuServerEvents

**server · Delivered**

`bedrockOreVeins(handler)`, `fluidVeins(handler)`, `oreVeins(handler)`, `registerCapes(handler)`

### GTCEuStartupEvents

**startup · Delivered**

`craftingComponents(handler)`, `materialModification(handler)`, `registry("gtceu:recipe_type", handler)`

### GTRenderJSEvents

**client · Delivered**

`registerDynamicRender(handler)`

**startup · Delivered**

`registerModelsForRender(handler)`

### GUIEvents

**client · Registered**

`createInventoryUI("kubejs:audit", handler)`, `createInventoryUI(handler)`, `createUI("kubejs:audit", handler)`, `createUI(handler)`

**startup · Registered**

`registerUI(handler)`

### GameStageEvents

**client · Registered**

`stageAdded("kubejs:audit", handler)`, `stageAdded(handler)`, `stageRemoved("kubejs:audit", handler)`, `stageRemoved(handler)`

**server · Registered**

`stageAdded("kubejs:audit", handler)`, `stageAdded(handler)`, `stageRemoved("kubejs:audit", handler)`, `stageRemoved(handler)`

### GoetyEvents

**server · Delivered**

`modifyRitual(handler)`, `registerBrew(handler)`, `registerResearch(handler)`, `registerRitual(handler)`, `removeRitual(handler)`

### IEEvents

**startup · Registered**

`multiblockForm("kubejs:audit", handler)`, `multiblockForm(handler)`

### ISSEvents

**server · Registered**

`entitySpellOnCast(handler)`, `entitySpellPreCast(handler)`, `spellOnCast(handler)`, `spellPreCast(handler)`

**server · Delivered**

`changeMana(handler)`, `manaRegen(handler)`

**startup · Delivered**

`modifySpell(handler)`, `spellSelection(handler)`

### ItemEntityEvents

**client · Registered**

`tick("minecraft:stick", handler)`, `tick(handler)`

**server · Registered**

`death(handler)`, `hurt("minecraft:stick", handler)`, `hurt(handler)`, `removed("minecraft:stick", handler)`, `removed(handler)`, `spawned("minecraft:stick", handler)`, `spawned(handler)`, `tick("minecraft:stick", handler)`, `tick(handler)`

### ItemEvents

**client · Delivered**

`tooltip(handler)`

### JEIEvents

**client · Delivered**

`addFluids(handler)`, `addItems(handler)`, `hideCustom(handler)`, `hideFluids(handler)`, `hideItems(handler)`, `information(handler)`, `removeCategories(handler)`, `removeRecipes(handler)`, `subtypes(handler)`

### JEIKubeJSEvents

**client · Delivered**

`registerCategories(handler)`, `registerRecipes(handler)`

### KJSCAutoEvents

**client · Registered**

`armCollect(handler)`, `armDeposit(handler)`, `basinOperation(handler)`, `blockDestroy(handler)`, `deployerUse(handler)`

**server · Registered**

`armCollect(handler)`, `armDeposit(handler)`, `basinOperation(handler)`, `blockDestroy(handler)`, `deployerUse(handler)`

**startup · Delivered**

`customFanJei(handler)`, `customFanRegistry(handler)`

### KeyBindEvents

**client · Registered**

`firstKeyPress("kubejs:audit", handler)`, `firstKeyPress(handler)`, `firstKeyPressInGui("kubejs:audit", handler)`, `firstKeyPressInGui(handler)`, `keyPress("kubejs:audit", handler)`, `keyPress(handler)`, `keyPressInGui("kubejs:audit", handler)`, `keyPressInGui(handler)`, `keyRelease("kubejs:audit", handler)`, `keyRelease(handler)`, `keyReleaseInGui("kubejs:audit", handler)`, `keyReleaseInGui(handler)`

**startup · Delivered**

`modify(handler)`, `register(handler)`

### KuEvents

**server · Delivered**

`playerStarterItems(handler)`

### KubeLoaderEvents

**client · Registered**

`rightClicked("minecraft:stick", handler)`, `rightClicked(handler)`, `tridentReleased("minecraft:stick", handler)`, `tridentReleased(handler)`

**server · Registered**

`itemHurt("minecraft:stick", handler)`, `itemHurt(handler)`, `rightClicked("minecraft:stick", handler)`, `rightClicked(handler)`, `tridentReleased("minecraft:stick", handler)`, `tridentReleased(handler)`

### LDLibUI

**client · Registered**

`block("kubejs:audit", handler)`, `block(handler)`, `item("kubejs:audit", handler)`, `item(handler)`

**server · Registered**

`block("kubejs:audit", handler)`, `block(handler)`, `item("kubejs:audit", handler)`, `item(handler)`

### LootJS

**server · Delivered**

`modifiers(handler)`

### LycheeEvents

**client · Registered**

`clickedInfoBadge("kubejs:audit", handler)`, `clickedInfoBadge(handler)`

**startup · Registered**

`customAction("kubejs:audit", handler)`, `customAction(handler)`, `customCondition("kubejs:audit", handler)`, `customCondition(handler)`

### MEJSEvents

**server · Registered**

`blockCollision(handler)`, `deathMessage(handler)`, `durabilityDamage("minecraft:stick", handler)`, `durabilityDamage(handler)`, `entityCollision("minecraft:pig", handler)`, `entityCollision(handler)`, `entityMove("minecraft:pig", handler)`, `entityRandomTeleport(handler)`, `entityStartRiding("minecraft:pig", handler)`, `entityStartRiding(handler)`, `entityStopRiding("minecraft:pig", handler)`, `entityStopRiding(handler)`, `entityTick("minecraft:pig", handler)`, `newDay(handler)`, `standOnFluid(handler)`

**server · Delivered**

`chunkTick(handler)`, `entityMove(handler)`, `entityTick(handler)`

### MJSModelEvents

**startup · Delivered**

`registerAdder(handler)`

### MachineryEvents

**server · Delivered**

`multiblock(handler)`

### MantleJSEvents

**startup · Delivered**

`bookRegistry(handler)`, `pageTypeRegistry(handler)`, `transformerRegistry(handler)`

### MerchantEvents

**client · Registered**

`switchTrade(handler)`

**server · Registered**

`afterTrade(handler)`

### MinestuckEvents

**server · Registered**

`alchemy(handler)`, `connectionClosed(handler)`, `connectionCreated(handler)`, `gristDrops(handler)`, `onEntry(handler)`

### MoreJSEvents

**client · Registered**

`enchantmentTableTooltip(handler)`

**server · Registered**

`enchantmentTableChanged(handler)`, `enchantmentTableEnchant(handler)`, `enchantmentTableIsEnchantable(handler)`, `filterAvailableEnchantments(handler)`, `filterEnchantedBookTrade(handler)`, `piglinPlayerBehavior(handler)`, `playerStartTrading(handler)`, `structureAfterPlace(handler)`, `structureLoad(handler)`, `teleport(handler)`, `updateAbstractVillagerOffers(handler)`, `updateVillagerOffers(handler)`, `updateWandererOffers(handler)`

**server · Delivered**

`playerXpChange(handler)`, `villagerTrades(handler)`, `wandererTrades(handler)`

**startup · Delivered**

`registerPotionBrewing(handler)`

### MusicEvents

**client · Delivered**

`chooseMusic(handler)`

### MysticalAgricultureStartupEvents

**startup · Registered**

`mob_soul(handler)`

**startup · Delivered**

`crop(handler)`

### NaturesAuraEvents

**startup · Delivered**

`init(handler)`

### OriginEvents

**client · Registered**

`OriginBiEntAction("kubejs:audit", handler)`, `OriginBiEntAction(handler)`, `OriginBiEntCondition("kubejs:audit", handler)`, `OriginBiEntCondition(handler)`, `OriginBlockAction("kubejs:audit", handler)`, `OriginBlockAction(handler)`, `OriginBlockCondition("kubejs:audit", handler)`, `OriginBlockCondition(handler)`, `OriginDamageCondition("kubejs:audit", handler)`, `OriginDamageCondition(handler)`, `OriginEntAction("kubejs:audit", handler)`, `OriginEntAction(handler)`, `OriginEntCondition("kubejs:audit", handler)`, `OriginEntCondition(handler)`, `OriginItemAction("kubejs:audit", handler)`, `OriginItemAction(handler)`, `OriginItemCondition("kubejs:audit", handler)`, `OriginItemCondition(handler)`

**server · Registered**

`OriginBiEntAction("kubejs:audit", handler)`, `OriginBiEntAction(handler)`, `OriginBiEntCondition("kubejs:audit", handler)`, `OriginBiEntCondition(handler)`, `OriginBlockAction("kubejs:audit", handler)`, `OriginBlockAction(handler)`, `OriginBlockCondition("kubejs:audit", handler)`, `OriginBlockCondition(handler)`, `OriginDamageCondition("kubejs:audit", handler)`, `OriginDamageCondition(handler)`, `OriginEntAction("kubejs:audit", handler)`, `OriginEntAction(handler)`, `OriginEntCondition("kubejs:audit", handler)`, `OriginEntCondition(handler)`, `OriginItemAction("kubejs:audit", handler)`, `OriginItemAction(handler)`, `OriginItemCondition("kubejs:audit", handler)`, `OriginItemCondition(handler)`

### PlayerEvents

**server · Registered**

`spellOnCast(handler)`, `spellPreCast(handler)`

**server · Delivered**

`changeMana(handler)`, `manaRegen(handler)`

**startup · Delivered**

`spellSelection(handler)`

### PmmoJS

**server · Registered**

`enchant(handler)`, `entityDamagePenalty(handler)`, `furnace(handler)`, `internal("LOGIN", handler)`, `itemstackDamagePenalty(handler)`, `salvage(handler)`, `trigger("BLOCK_BREAK", handler)`, `xp(handler)`, `xpBySkill("kubejs:audit", handler)`

**server · Delivered**

`antiCheeseConfig(handler)`, `autoValueConfig(handler)`, `globalsConfig(handler)`, `perksConfig(handler)`, `serverConfig(handler)`, `settings(handler)`, `skillsConfig(handler)`

**startup · Delivered**

`registerPerk(handler)`, `registerPredicate(handler)`

### Ponder

**client · Delivered**

`registry(handler)`, `tags(handler)`

### PowahEvents

**server · Delivered**

`coolants(handler)`, `heatSource(handler)`, `magmaticFluid(handler)`, `registerCoolants(handler)`, `registerHeatSource(handler)`, `registerMagmaticFluid(handler)`

### PresenceJSEvents

**client · Registered**

`build(handler)`, `disconnected(handler)`, `join(handler)`, `joinRequest(handler)`, `ready(handler)`, `spectate(handler)`, `webhookError(handler)`, `webhookResponse(handler)`

### ProjectEEvents

**server · Delivered**

`setEMC(handler)`

**startup · Delivered**

`registerWorldTransmutations(handler)`

### ProjectileEvents

**server · Registered**

`shoot("minecraft:pig", handler)`, `shoot(handler)`, `tick("minecraft:pig", handler)`, `tick(handler)`

### PufferfishSkillsEvents

**server · Registered**

`categoryLock(handler)`, `categoryUnlock(handler)`, `skillLock(handler)`, `skillRepeatUnlock(handler)`, `skillScreenClose(handler)`, `skillUnlock(handler)`

### REIEvents

**client · Registered**

`add("kubejs:audit", handler)`, `hide("kubejs:audit", handler)`

**client · Delivered**

`groupEntries(handler)`, `information(handler)`, `removeCategories(handler)`, `removeRecipes(handler)`

### RadialMenuEvents

**client · Delivered**

`register(handler)`

### RarityJSEvents

**startup · Delivered**

`register(handler)`

### RenderEntityEvents

**client · Registered**

`afterRender(handler)`, `beforeRender(handler)`

### RenderLevelEvents

**client · Delivered**

`afterBlockEntities(handler)`, `afterCutout(handler)`, `afterCutoutMipped(handler)`, `afterEntities(handler)`, `afterLevel(handler)`, `afterParticles(handler)`, `afterSky(handler)`, `afterTerrain(handler)`, `afterTranslucent(handler)`, `afterTripwires(handler)`, `afterWeather(handler)`

### SanityEvents

**client · Delivered**

`indicatorRender(handler)`

**server · Registered**

`equippedSource("minecraft:stick", handler)`, `itemSource("minecraft:stick", handler)`, `trigger(Java.loadClass('work.crash.skyraah.sanityjs.event.SanityEventType').PLAYER_HURT, handler)`

**server · Delivered**

`change(handler)`, `tick(handler)`

### ServerEvents

**server · Delivered**

`tags("apoli:bientity_action", handler)`, `tags("apoli:bientity_condition", handler)`, `tags("apoli:biome_condition", handler)`, `tags("apoli:block_action", handler)`, `tags("apoli:block_condition", handler)`, `tags("apoli:configured_bientity_action", handler)`, `tags("apoli:configured_bientity_condition", handler)`, `tags("apoli:configured_biome_condition", handler)`, `tags("apoli:configured_block_action", handler)`, `tags("apoli:configured_block_condition", handler)`, `tags("apoli:configured_damage_condition", handler)`, `tags("apoli:configured_entity_action", handler)`, `tags("apoli:configured_entity_condition", handler)`, `tags("apoli:configured_fluid_condition", handler)`, `tags("apoli:configured_item_action", handler)`, `tags("apoli:configured_item_condition", handler)`, `tags("apoli:configured_modifier", handler)`, `tags("apoli:configured_power", handler)`, `tags("apoli:damage_condition", handler)`, `tags("apoli:entity_action", handler)`, `tags("apoli:entity_condition", handler)`, `tags("apoli:fluid_condition", handler)`, `tags("apoli:global_power_set", handler)`, `tags("apoli:item_action", handler)`, `tags("apoli:item_condition", handler)`, `tags("apoli:modifier", handler)`, `tags("apoli:power_factory", handler)`, `tags("botania:brews", handler)`, `tags("create:arm_interaction_point_type", handler)`, `tags("create:contraption_type", handler)`, `tags("create:display_source", handler)`, `tags("create:display_target", handler)`, `tags("create:fan_processing_type", handler)`, `tags("create:item_attribute_type", handler)`, `tags("create:mounted_fluid_storage_type", handler)`, `tags("create:mounted_item_storage_type", handler)`, `tags("create:potato_projectile/block_hit_action", handler)`, `tags("create:potato_projectile/entity_hit_action", handler)`, `tags("create:potato_projectile/render_mode", handler)`, `tags("create:potato_projectile/type", handler)`, `tags("createdieselgenerators:fuel_type", handler)`, `tags("forbidden_arcanus:enhancer/definition", handler)`, `tags("forbidden_arcanus:hephaestus_forge/input", handler)`, `tags("forbidden_arcanus:hephaestus_forge/ritual", handler)`, `tags("irons_spellbooks:schools", handler)`, `tags("irons_spellbooks:spells", handler)`, `tags("irons_spellbooks:upgrade_orb_type", handler)`, `tags("mekanism:gas", handler)`, `tags("mekanism:infuse_type", handler)`, `tags("mekanism:pigment", handler)`, `tags("mekanism:robit_skin", handler)`, `tags("mekanism:slurry", handler)`, `tags("minestuck:grist", handler)`, `tags("minestuck:terrain_land_type", handler)`, `tags("minestuck:title_land_type", handler)`

### StartupEvents

**startup · Delivered**

`registry("ae2:keytypes", handler)`, `registry("alloy_smelter_js:alloy_smelter", handler)`, `registry("apoli:bientity_action", handler)`, `registry("apoli:bientity_condition", handler)`, `registry("apoli:biome_condition", handler)`, `registry("apoli:block_action", handler)`, `registry("apoli:block_condition", handler)`, `registry("apoli:configured_bientity_action", handler)`, `registry("apoli:configured_bientity_condition", handler)`, `registry("apoli:configured_biome_condition", handler)`, `registry("apoli:configured_block_action", handler)`, `registry("apoli:configured_block_condition", handler)`, `registry("apoli:configured_damage_condition", handler)`, `registry("apoli:configured_entity_action", handler)`, `registry("apoli:configured_entity_condition", handler)`, `registry("apoli:configured_fluid_condition", handler)`, `registry("apoli:configured_item_action", handler)`, `registry("apoli:configured_item_condition", handler)`, `registry("apoli:configured_modifier", handler)`, `registry("apoli:configured_power", handler)`, `registry("apoli:damage_condition", handler)`, `registry("apoli:entity_action", handler)`, `registry("apoli:entity_condition", handler)`, `registry("apoli:fluid_condition", handler)`, `registry("apoli:global_power_set", handler)`, `registry("apoli:item_action", handler)`, `registry("apoli:item_condition", handler)`, `registry("apoli:modifier", handler)`, `registry("apoli:power_factory", handler)`, `registry("bloodmagic:anointment", handler)`, `registry("bloodmagic:bloodorbs", handler)`, `registry("bloodmagic:upgrades", handler)`, `registry("botania:brews", handler)`, `registry("calio:player_ability", handler)`, `registry("computercraft:pocket_upgrade_serialiser", handler)`, `registry("computercraft:turtle_upgrade_serialiser", handler)`, `registry("create:arm_interaction_point_type", handler)`, `registry("create:contraption_type", handler)`, `registry("create:display_source", handler)`, `registry("create:display_target", handler)`, `registry("create:fan_processing_type", handler)`, `registry("create:item_attribute_type", handler)`, `registry("create:mounted_fluid_storage_type", handler)`, `registry("create:mounted_item_storage_type", handler)`, `registry("create:potato_projectile/block_hit_action", handler)`, `registry("create:potato_projectile/entity_hit_action", handler)`, `registry("create:potato_projectile/render_mode", handler)`, `registry("create:potato_projectile/type", handler)`, `registry("createdieselgenerators:fuel_type", handler)`, `registry("enderio:conduit_types", handler)`, `registry("forbidden_arcanus:enhancer/definition", handler)`, `registry("forbidden_arcanus:enhancer/effect", handler)`, `registry("forbidden_arcanus:enhancer/effect_condition", handler)`, `registry("forbidden_arcanus:hephaestus_forge/input", handler)`, `registry("forbidden_arcanus:hephaestus_forge/input_type", handler)`, `registry("forbidden_arcanus:hephaestus_forge/ritual", handler)`, `registry("forbidden_arcanus:item_modifier", handler)`, `registry("forbidden_arcanus:mundabitur_interaction", handler)`, `registry("forbidden_arcanus:ritual_result", handler)`, `registry("goety:ritual_factory", handler)`, `registry("irons_spellbooks:schools", handler)`, `registry("irons_spellbooks:spells", handler)`, `registry("irons_spellbooks:upgrade_orb_type", handler)`, `registry("kubejs:alloy_smelter", handler)`, `registry("lrtactical:melee_type", handler)`, `registry("lrtactical:throwable_type", handler)`, `registry("lychee:contextual", handler)`, `registry("lychee:post_action", handler)`, `registry("mekanism:gas", handler)`, `registry("mekanism:infuse_type", handler)`, `registry("mekanism:module", handler)`, `registry("mekanism:pigment", handler)`, `registry("mekanism:robit_skin", handler)`, `registry("mekanism:robit_skin_serializer", handler)`, `registry("mekanism:slurry", handler)`, `registry("minestuck:dialogue_condition", handler)`, `registry("minestuck:dialogue_trigger", handler)`, `registry("minestuck:grist", handler)`, `registry("minestuck:modus_type", handler)`, `registry("minestuck:recipe_interpreter_codec", handler)`, `registry("minestuck:terrain_land_type", handler)`, `registry("minestuck:title_land_type", handler)`, `registry("neoforge:attachment_types", handler)`, `registry("occultism:ritual_factory", handler)`, `registry("occultism:spirit_job_factory", handler)`, `registry("origins:badge_factory", handler)`, `registry("origins:origins", handler)`, `registry("pneumaticcraft:harvest_handlers", handler)`, `registry("pneumaticcraft:hoe_handlers", handler)`, `registry("pneumaticcraft:prog_widgets", handler)`

### TConJSEvents

**client · Delivered**

`materialColorSprite(handler)`

**server · Delivered**

`equipmentChange(handler)`, `materialDefinition(handler)`

**startup · Delivered**

`modifierRegistry(handler)`

### TFCEvents

**server · Registered**

`animalProduct(handler)`, `collapse(handler)`, `createChunkDataProvider("kubejs:audit", handler)`, `douseFire(handler)`, `limitContainer("minecraft:generic_9x3", handler)`, `log(handler)`, `prospect(handler)`, `startFire(handler)`

**server · Delivered**

`data(handler)`, `selectClimateModel(handler)`, `worldgenData(handler)`

**startup · Delivered**

`birthdays(handler)`, `createGlassOperations(handler)`, `defaultWorldSettings(handler)`, `prospectRepresentative(handler)`, `registerClimateModel(handler)`, `registerFaunas(handler)`, `registerFoodTrait(handler)`, `registerInteractions(handler)`, `registerItemStackModifier(handler)`, `registerItemStackModifierConverters(handler)`, `rockSettings(handler)`

### TaCZClientEvents

**client · Registered**

`playerAim(handler)`, `playerMelee(handler)`, `playerReload(handler)`, `playerShoot(handler)`

**client · Delivered**

`gunIndexLoad(handler)`

### TaCZServerEvents

**server · Registered**

`entityAim(handler)`, `entityMelee(handler)`, `entityReload(handler)`, `entityShoot(handler)`

**server · Delivered**

`ammoIndexLoad(handler)`, `attachmentDataLoad(handler)`, `attachmentIndexLoad(handler)`, `attachmentTagsLoad(handler)`, `gunDataLoad(handler)`, `gunIndexLoad(handler)`

### TaCZStartupEvents

**startup · Delivered**

`ammoIndexLoad(handler)`, `attachmentDataLoad(handler)`, `attachmentIndexLoad(handler)`, `attachmentTagsLoad(handler)`, `gunDataLoad(handler)`, `gunIndexLoad(handler)`, `recipeLoad(handler)`, `recipeLoadBegin(handler)`, `recipeLoadEnd(handler)`

### TacticalJSEvents

**server · Delivered**

`consumableIndexLoad(handler)`, `meleeIndexLoad(handler)`, `throwableIndexLoad(handler)`

**startup · Delivered**

`consumableIndexLoad(handler)`, `meleeIndexLoad(handler)`, `throwableIndexLoad(handler)`

### TimelessGunEvents

**client · Registered**

`beforeRenderHand("kubejs:audit", handler)`, `entityHurtByGunPost("kubejs:audit", handler)`, `entityHurtByGunPost(handler)`, `entityHurtByGunPre("kubejs:audit", handler)`, `entityHurtByGunPre(handler)`, `entityKillByGun("kubejs:audit", handler)`, `entityKillByGun(handler)`, `gunDraw("kubejs:audit", handler)`, `gunFinishReload("kubejs:audit", handler)`, `gunFinishReload(handler)`, `gunFire("kubejs:audit", handler)`, `gunFire(handler)`, `gunFirePost("kubejs:audit", handler)`, `gunFirePost(handler)`, `gunFireSelect("kubejs:audit", handler)`, `gunFireSelect(handler)`, `gunMelee("kubejs:audit", handler)`, `gunMelee(handler)`, `gunReload("kubejs:audit", handler)`, `gunReload(handler)`, `gunShoot("kubejs:audit", handler)`, `gunShoot(handler)`, `renderItemInHandBobHurt("kubejs:audit", handler)`, `renderItemInHandBobView("kubejs:audit", handler)`, `renderLevelBobHurt("kubejs:audit", handler)`, `renderLevelBobView("kubejs:audit", handler)`, `swapItemWithOffHand("kubejs:audit", handler)`, `swapItemWithOffHand(handler)`

**client · Delivered**

`beforeRenderHand(handler)`, `gunDraw(handler)`, `renderItemInHandBobHurt(handler)`, `renderItemInHandBobView(handler)`, `renderLevelBobHurt(handler)`, `renderLevelBobView(handler)`

**server · Registered**

`ammoHitBlock("kubejs:audit", handler)`, `ammoHitBlock(handler)`, `attachmentProperty("kubejs:audit", handler)`, `attachmentProperty(handler)`, `entityHurtByGunPost("kubejs:audit", handler)`, `entityHurtByGunPost(handler)`, `entityHurtByGunPre("kubejs:audit", handler)`, `entityHurtByGunPre(handler)`, `entityKillByGun("kubejs:audit", handler)`, `entityKillByGun(handler)`, `gunDraw("kubejs:audit", handler)`, `gunFinishReload("kubejs:audit", handler)`, `gunFinishReload(handler)`, `gunFire("kubejs:audit", handler)`, `gunFire(handler)`, `gunFirePost("kubejs:audit", handler)`, `gunFirePost(handler)`, `gunFireSelect("kubejs:audit", handler)`, `gunFireSelect(handler)`, `gunMelee("kubejs:audit", handler)`, `gunMelee(handler)`, `gunReload("kubejs:audit", handler)`, `gunReload(handler)`, `gunShoot("kubejs:audit", handler)`, `gunShoot(handler)`

**server · Delivered**

`gunDraw(handler)`

### TipEvents

**client · Delivered**

`register(handler)`

### TooltipJSEvents

**client · Registered**

`gatherComponents("minecraft:stick", handler)`, `gatherComponents(handler)`, `renderToolTip("minecraft:stick", handler)`, `renderToolTip(handler)`

**client · Delivered**

`itemToolTip("minecraft:stick", handler)`, `itemToolTip(handler)`

### WorldJSEvents

**client · Delivered**

`skyColor(handler)`, `skyTexture(handler)`

### hp_TetraDataEvents

**server · Delivered**

`queue(handler)`

**startup · Delivered**

`register(handler)`

## Additional callback checks

A listener can register even when the event never reaches it. See the addon notes for the script folder, filter or alternative to use.

- [Detect a crafting terminal (applied-kubejs)](../applied-kubejs/overview.md)
- [Check file creation, content and access (filesjs)](../filesjs/notifications.md)
- [Stop checking a file safely (filesjs)](../filesjs/relative-watch.md)
- [Recognize an inventory screen (guijs)](../guijs/screen.md)
- [Choose the script folder (kubejs-create-automation)](../kubejs-create-automation/overview.md)
- [Identify a released trident (kubeloader)](../kubeloader/overview.md)
- [Filter entities, items and projectiles (moreeventsjs)](../moreeventsjs/overview.md)
- [Choose the script folder (originjs)](../originjs/power-callbacks.md)
- [Check the held gun (tacz-js)](../tacz-js/hand.md)

### Observed callbacks

| Folder | Listener | Arguments | Event type in the declaration |
| --- | --- | ---: | --- |
| server | `AE2Events.craftingJobCompleted` | 1 | `$AppliedKJSEvents$CraftingCpuEventJS` |
| server | `AE2Events.craftingJobStarted` | 1 | `$AppliedKJSEvents$CraftingCpuEventJS` |
| server | `AE2Events.craftingJobStopped` | 1 | `$AppliedKJSEvents$CraftingCpuEventJS` |
| server | `AE2Events.craftingJobStuck` | 1 | `$AppliedKJSEvents$CraftingCpuEventJS` |
| server | `AE2Events.craftingRequested` | 1 | `$AppliedKJSEvents$CraftingRequestedEventJS` |
| server | `AE2Events.networkChanged` | 1 | `$AppliedKJSEvents$GridChangedEventJS` |
| server | `AE2Events.networkCreated` | 1 | `$AppliedKJSEvents$GridLifecycleEventJS` |
| server | `AE2Events.networkPowerState` | 1 | `$AppliedKJSEvents$GridPowerStateEventJS` |
| server | `AE2Events.networkRemoved` | 1 | `$AppliedKJSEvents$GridLifecycleEventJS` |
| server | `AE2Events.storageDelta` | 1 | `$AppliedKJSEvents$StorageDeltaEventJS` |
| server | `AE2Events.storageThreshold` | 1 | `$AppliedKJSEvents$StorageThresholdEventJS` |
| startup | `AE2MeteorEvent.terrain` | 1 | `$AE2MeteorTerrainEventJS` |
| server | `AlloySmelterEvent.workingTick` | 1 | `$WorkingTickEventJS` |
| client | `AnimationJS.playerRenderer` | 1 | `$PlayerRenderEvent` |
| server | `ApothEvents.attributeChanged` | 2 | `$EnchantSpawnerAttrEventJS$AttributeChanged` |
| server | `ApothEvents.augmentItem` | 1 | `$WorkbenchEventJS$Augment` |
| server | `ApothEvents.bossSpawn` | 1 | `$BossSpawnEventJS$Boss` |
| server | `ApothEvents.canReforge` | 1 | `$WorkbenchEventJS$CanReforge` |
| server | `ApothEvents.canSocketGem` | 1 | `$SocketingEventJS$CanSocket` |
| server | `ApothEvents.criticalStrike` | 1 | `$CombatEventJS$CriticalStrike` |
| server | `ApothEvents.dodge` | 1 | `$CombatEventJS$Dodge` |
| server | `ApothEvents.enchantingTableStats` | 1 | `$EnchantSpawnerAttrEventJS$TableStats` |
| server | `ApothEvents.getItemSockets` | 2 | `$SocketingEventJS$GetSockets` |
| startup | `ApothEvents.getItemSockets` | 2 | `$SocketingEventJS$GetSockets` |
| server | `ApothEvents.libraryDeposit` | 1 | `$EnchantSpawnerAttrEventJS$LibraryDeposit` |
| server | `ApothEvents.libraryExtract` | 1 | `$EnchantSpawnerAttrEventJS$LibraryExtract` |
| server | `ApothEvents.minibossSpawn` | 1 | `$BossSpawnEventJS$Miniboss` |
| server | `ApothEvents.reforgeComplete` | 1 | `$WorkbenchEventJS$ReforgeComplete` |
| server | `ApothEvents.reforgeCost` | 1 | `$WorkbenchEventJS$ReforgeCost` |
| server | `ApothEvents.reforgePreview` | 1 | `$WorkbenchEventJS$ReforgePreview` |
| server | `ApothEvents.salvageItem` | 1 | `$WorkbenchEventJS$Salvage` |
| server | `ApothEvents.socketGem` | 1 | `$SocketingEventJS$ModifyResult` |
| server | `ApothEvents.spawnerModify` | 1 | `$EnchantSpawnerAttrEventJS$SpawnerModify` |
| server | `ApothEvents.spawnerSpawn` | 1 | `$EnchantSpawnerAttrEventJS$SpawnerSpawn` |
| client | `ArchEvents.handleClient` | 2 | `$ProxyEventJS` |
| server | `ArchEvents.handleServer` | 2 | `$ProxyEventJS` |
| startup | `ArchEvents.handleStartup` | 2 | `$ProxyEventJS` |
| server | `ArsEvents.dispelPost` | 1 | `$SpellLifecycleEventJS$DispelPost` |
| server | `ArsEvents.dispelPre` | 1 | `$SpellLifecycleEventJS$DispelPre` |
| server | `ArsEvents.effectResolvePost` | 1 | `$SpellLifecycleEventJS$EffectResolvePost` |
| server | `ArsEvents.effectResolvePre` | 1 | `$SpellLifecycleEventJS$EffectResolvePre` |
| server | `ArsEvents.familiarSummon` | 1 | `$ManaSummonEventJS$FamiliarSummon` |
| server | `ArsEvents.ritualComplete` | 1 | `$RitualSourceEventJS$RitualComplete` |
| server | `ArsEvents.ritualStart` | 1 | `$RitualSourceEventJS$RitualStart` |
| server | `ArsEvents.sourceChange` | 1 | `$RitualSourceEventJS$SourceChange` |
| server | `ArsEvents.spellCast` | 1 | `$SpellLifecycleEventJS$SpellCast` |
| server | `ArsEvents.spellCostCalc` | 1 | `$SpellLifecycleEventJS$SpellCostCalc` |
| server | `ArsEvents.spellDamagePost` | 1 | `$SpellLifecycleEventJS$SpellDamagePost` |
| server | `ArsEvents.spellDamagePre` | 1 | `$SpellLifecycleEventJS$SpellDamagePre` |
| server | `ArsEvents.spellModifier` | 1 | `$SpellLifecycleEventJS$SpellModifier` |
| server | `ArsEvents.spellProjectileHit` | 1 | `$SpellLifecycleEventJS$SpellProjectileHit` |
| server | `ArsEvents.spellResolvePost` | 1 | `$SpellLifecycleEventJS$SpellResolvePost` |
| server | `ArsEvents.spellResolvePre` | 1 | `$SpellLifecycleEventJS$SpellResolvePre` |
| server | `ArsEvents.summon` | 1 | `$ManaSummonEventJS$Summon` |
| server | `ArsEvents.summonDeath` | 1 | `$ManaSummonEventJS$SummonDeath` |
| server | `BlockEntityEvents.added` | 2 | `$BlockEntityEventJS` |
| server | `BlockEntityEvents.added` | 1 | `$BlockEntityEventJS` |
| server | `BlockEntityEvents.death` | 1 | `$BlockEntityDeathEventJS` |
| server | `BlockEntityEvents.loaded` | 1 | `$BlockEntityEventJS` |
| server | `BlockEntityEvents.loaded` | 2 | `$BlockEntityEventJS` |
| server | `BlockEntityEvents.removed` | 1 | `$BlockEntityEventJS` |
| server | `BlockEntityEvents.removed` | 2 | `$BlockEntityEventJS` |
| client | `BlockEntityEvents.tick` | 2 | `$BlockEntityEventJS` |
| client | `BlockEntityEvents.tick` | 1 | `$BlockEntityEventJS` |
| server | `BlockEntityEvents.tick` | 1 | `$BlockEntityTickEventJS` |
| server | `BlockEntityEvents.tick` | 2 | `$BlockEntityEventJS` |
| server | `BlockEntityEvents.tick` | 1 | `$BlockEntityEventJS` |
| server | `BlockEntityEvents.unloaded` | 1 | `$BlockEntityEventJS` |
| server | `BlockEntityEvents.unloaded` | 2 | `$BlockEntityEventJS` |
| server | `BotanyPotsEvents.onCropGrow` | 1 | `$KubeJSBotanyPotsPlugin$CropGrowEvent` |
| server | `CDGEvents.oilAmount` | 1 | `$GetChunkOilAmountEventJS$0` |
| server | `CDGKJSEvents.oilAmount` | 1 | `$GetChunkOilAmountEventJS` |
| server | `CommonAddedEvents.entityEnterChunk` | 1 | `$EntityEnterChunkEventJS` |
| server | `CommonAddedEvents.entityTame` | 1 | `$EntityTameEventJS` |
| server | `CommonAddedEvents.playerChangeDimension` | 1 | `$PlayerChangeDimensionEventJS` |
| server | `CommonAddedEvents.playerClone` | 1 | `$PlayerCloneEventJS` |
| server | `CommonAddedEvents.playerRespawn` | 1 | `$PlayerRespawnEventJS` |
| server | `ContraptionEvents.afterBlockDestroy` | 1 | `$ContraptionAfterBlockDestroyEventJS` |
| server | `ContraptionEvents.beforeBlockDestroy` | 1 | `$ContraptionBeforeBlockDestroyEventJS` |
| server | `ContraptionEvents.beforeDisassemble` | 1 | `$ContraptionBeforeDisassembleEventJS` |
| server | `CreateEvents.basinRecipeComplete` | 1 | `$BasinRecipeEventJS` |
| server | `CreateEvents.contraptionAssemble` | 1 | `$ContraptionLifecycleEventJS$Assemble` |
| server | `CreateEvents.contraptionDisassemble` | 1 | `$ContraptionLifecycleEventJS$Disassemble` |
| server | `CreateEvents.deployerActivate` | 1 | `$DeployerActivateEventJS` |
| server | `CreateEvents.frogportTransfer` | 1 | `$FrogportTransferEventJS` |
| server | `CreateEvents.packagerSend` | 1 | `$PackagerEventJS$Send` |
| server | `CreateEvents.packagerUnpack` | 1 | `$PackagerEventJS$Unpack` |
| server | `CreateEvents.pipeFluidFlow` | 1 | `$PipeCollisionEventJS$Flow` |
| server | `CreateEvents.pipeFluidSpill` | 1 | `$PipeCollisionEventJS$Spill` |
| server | `CreateEvents.potatoAmmo` | 1 | `$PotatoAmmoEventJS` |
| server | `CreateEvents.spoutFill` | 1 | `$SpoutFillEventJS` |
| server | `CreateEvents.trackGraphMerge` | 1 | `$TrackGraphMergeEventJS` |
| server | `CreateEvents.trainArrive` | 1 | `$TrainEventJS$Arrive` |
| server | `CreateEvents.trainDepart` | 1 | `$TrainEventJS$Depart` |
| server | `CreateEvents.trainDerail` | 1 | `$TrainEventJS$Derail` |
| client | `CuriosJSEvents.attributeModifier` | 1 | `$KubeJSCuriosEventJS$CurioAttributeModifier` |
| server | `CuriosJSEvents.attributeModifier` | 1 | `$KubeJSCuriosEventJS$CurioAttributeModifier` |
| server | `CuriosJSEvents.change` | 1 | `$KubeJSCuriosEventJS$CurioChange` |
| server | `CuriosJSEvents.dropRules` | 1 | `$KubeJSCuriosEventJS$DropRules` |
| server | `CuriosJSEvents.drops` | 1 | `$KubeJSCuriosEventJS$CurioDrops` |
| client | `CuriosJSEvents.equip` | 1 | `$KubeJSCuriosEventJS$CurioEquip` |
| server | `CuriosJSEvents.equip` | 1 | `$KubeJSCuriosEventJS$CurioEquip` |
| client | `CuriosJSEvents.slotModifiersUpdated` | 1 | `$KubeJSCuriosEventJS$SlotModifiersUpdated` |
| server | `CuriosJSEvents.slotModifiersUpdated` | 1 | `$KubeJSCuriosEventJS$SlotModifiersUpdated` |
| client | `CuriosJSEvents.unequip` | 1 | `$KubeJSCuriosEventJS$CurioUnequip` |
| server | `CuriosJSEvents.unequip` | 1 | `$KubeJSCuriosEventJS$CurioUnequip` |
| server | `EasyNPCEvents.actionExecuted` | 1 | `$NPCEventJS<(any)>` |
| server | `EasyNPCEvents.dialogOpened` | 1 | `$NPCEventJS<(any)>` |
| server | `EasyNPCEvents.removed` | 1 | `$NPCEventJS<(any)>` |
| server | `EasyNPCEvents.scriptAction` | 1 | `$NPCEventJS<(any)>` |
| server | `EasyNPCEvents.spawned` | 1 | `$NPCEventJS<(any)>` |
| server | `EasyNPCEvents.stateChanged` | 1 | `$NPCStateEventJS` |
| server | `EntityEvents.spellOnCast` | 1 | `$EntitySpellCastEventJS` |
| server | `EntityEvents.spellPreCast` | 1 | `$EntitySpellPreCastEventJS` |
| server | `EntityJSEvents.addGoalSelectors` | 2 | `$AddGoalSelectorsEventJS<(any)>` |
| server | `EntityJSEvents.addGoals` | 2 | `$AddGoalTargetsEventJS<(any)>` |
| server | `EntityJSEvents.buildBrain` | 2 | `$BuildBrainEventJS<(any)>` |
| server | `EntityJSEvents.buildBrainProvider` | 2 | `$BuildBrainProviderEventJS<(any)>` |
| startup | `ExDeorumEvents.registry` | 2 | `$MaterialRegistryKubeEvent` |
| client | `FTBQuestsKubeJSEvents.closeChapter` | 1 | `$FTBQuestsOpenEvent` |
| client | `FTBQuestsKubeJSEvents.closeChapterGroup` | 1 | `$FTBQuestsOpenEvent` |
| client | `FTBQuestsKubeJSEvents.closeQuest` | 1 | `$FTBQuestsOpenEvent` |
| client | `FTBQuestsKubeJSEvents.openChapter` | 1 | `$FTBQuestsOpenEvent` |
| client | `FTBQuestsKubeJSEvents.openChapterGroup` | 1 | `$FTBQuestsOpenEvent` |
| client | `FTBQuestsKubeJSEvents.openQuest` | 1 | `$FTBQuestsOpenEvent` |
| server | `Files.directoryCreated` | 1 | `$FileEventJS` |
| server | `Files.directoryDeleted` | 1 | `$FileEventJS` |
| server | `Files.fileBackupCreated` | 1 | `$FileEventJS` |
| server | `Files.fileChanged` | 1 | `$FileEventJS` |
| server | `Files.fileContentChangedSignificantly` | 1 | `$FileEventJS` |
| server | `Files.fileCopied` | 1 | `$FileEventJS` |
| server | `Files.fileDeleted` | 1 | `$FileEventJS` |
| server | `Files.fileMoved` | 1 | `$FileEventJS` |
| server | `Files.fileRenamed` | 1 | `$FileEventJS` |
| server | `Files.filesMerged` | 1 | `$FileEventJS` |
| client | `GUIEvents.createUI` | 2 | `$CreateUIEventJS` |
| client | `GUIEvents.createUI` | 1 | `$CreateUIEventJS` |
| startup | `GUIEvents.registerUI` | 1 | `$RegisterGUIEventJS` |
| client | `GameStageEvents.stageAdded` | 2 | `$GameStageEventJS` |
| client | `GameStageEvents.stageAdded` | 1 | `$GameStageEventJS` |
| server | `GameStageEvents.stageAdded` | 2 | `$GameStageEventJS` |
| server | `GameStageEvents.stageAdded` | 1 | `$GameStageEventJS` |
| client | `GameStageEvents.stageRemoved` | 2 | `$GameStageEventJS` |
| client | `GameStageEvents.stageRemoved` | 1 | `$GameStageEventJS` |
| server | `GameStageEvents.stageRemoved` | 2 | `$GameStageEventJS` |
| server | `GameStageEvents.stageRemoved` | 1 | `$GameStageEventJS` |
| startup | `IEEvents.multiblockForm` | 2 | `$MultiblockFormEventJS` |
| startup | `IEEvents.multiblockForm` | 1 | `$MultiblockFormEventJS` |
| server | `ISSEvents.entitySpellOnCast` | 1 | `$EntitySpellCastEventJS` |
| server | `ISSEvents.entitySpellPreCast` | 1 | `$EntitySpellPreCastEventJS` |
| server | `ISSEvents.spellOnCast` | 1 | `$SpellOnCastEventJS` |
| server | `ISSEvents.spellPreCast` | 1 | `$SpellPreCastEventJS` |
| server | `ItemEntityEvents.death` | 1 | `$ItemEntityHurtEventJS` |
| server | `ItemEntityEvents.hurt` | 1 | `$ItemEntityDeathEventJS` |
| server | `ItemEntityEvents.hurt` | 2 | `$ItemEntityHurtEventJS` |
| server | `ItemEntityEvents.hurt` | 1 | `$ItemEntityHurtEventJS` |
| server | `ItemEntityEvents.removed` | 2 | `$ItemEntityEventJS` |
| server | `ItemEntityEvents.removed` | 1 | `$ItemEntityEventJS` |
| server | `ItemEntityEvents.spawned` | 1 | `$ItemEntityEventJS` |
| server | `ItemEntityEvents.spawned` | 2 | `$ItemEntityEventJS` |
| client | `ItemEntityEvents.tick` | 1 | `$ItemEntityEventJS` |
| client | `ItemEntityEvents.tick` | 2 | `$ItemEntityEventJS` |
| server | `ItemEntityEvents.tick` | 1 | `$ItemEntityEventJS` |
| server | `ItemEntityEvents.tick` | 2 | `$ItemEntityEventJS` |
| server | `ItemEntityEvents.tick` | 1 | `$ItemEntityTickEventJS` |
| client | `KJSCAutoEvents.armCollect` | 1 | `$MechanicalArmInteractionEventJS` |
| server | `KJSCAutoEvents.armCollect` | 1 | `$MechanicalArmInteractionEventJS` |
| client | `KJSCAutoEvents.armDeposit` | 1 | `$MechanicalArmDepositEventJS` |
| server | `KJSCAutoEvents.armDeposit` | 1 | `$MechanicalArmDepositEventJS` |
| server | `KJSCAutoEvents.basinOperation` | 1 | `$BasinOperationEventJS` |
| client | `KJSCAutoEvents.blockDestroy` | 1 | `$BlockDestroyEventJS` |
| server | `KJSCAutoEvents.blockDestroy` | 1 | `$BlockDestroyEventJS` |
| client | `KJSCAutoEvents.deployerUse` | 1 | `$DeployerUseEventJS` |
| server | `KJSCAutoEvents.deployerUse` | 1 | `$DeployerUseEventJS` |
| client | `KeyBindEvents.firstKeyPress` | 1 | `$KeyPressedEvent` |
| client | `KeyBindEvents.firstKeyPress` | 2 | `$KeyPressedEvent` |
| client | `KeyBindEvents.firstKeyPressInGui` | 2 | `$KeyPressedEvent` |
| client | `KeyBindEvents.firstKeyPressInGui` | 1 | `$KeyPressedEvent` |
| client | `KeyBindEvents.keyPress` | 2 | `$KeyPressedEvent` |
| client | `KeyBindEvents.keyPress` | 1 | `$KeyPressedEvent` |
| client | `KeyBindEvents.keyPressInGui` | 1 | `$KeyPressedEvent` |
| client | `KeyBindEvents.keyPressInGui` | 2 | `$KeyPressedEvent` |
| client | `KeyBindEvents.keyRelease` | 2 | `$KeyPressedEvent` |
| client | `KeyBindEvents.keyRelease` | 1 | `$KeyPressedEvent` |
| client | `KeyBindEvents.keyReleaseInGui` | 1 | `$KeyPressedEvent` |
| client | `KeyBindEvents.keyReleaseInGui` | 2 | `$KeyPressedEvent` |
| server | `KubeLoaderEvents.itemHurt` | 1 | `$ItemHurtEventJS` |
| server | `KubeLoaderEvents.itemHurt` | 2 | `$ItemHurtEventJS` |
| client | `KubeLoaderEvents.rightClicked` | 1 | `$KLRightclickedEventJS` |
| client | `KubeLoaderEvents.rightClicked` | 2 | `$KLRightclickedEventJS` |
| server | `KubeLoaderEvents.rightClicked` | 1 | `$KLRightclickedEventJS` |
| server | `KubeLoaderEvents.rightClicked` | 2 | `$KLRightclickedEventJS` |
| client | `KubeLoaderEvents.tridentReleased` | 1 | `$TridentReleased` |
| server | `KubeLoaderEvents.tridentReleased` | 1 | `$TridentReleased` |
| client | `LDLibUI.block` | 2 | `$UIEvents$BlockUIEventJS` |
| client | `LDLibUI.block` | 1 | `$UIEvents$BlockUIEventJS` |
| server | `LDLibUI.block` | 2 | `$UIEvents$BlockUIEventJS` |
| server | `LDLibUI.block` | 1 | `$UIEvents$BlockUIEventJS` |
| client | `LDLibUI.item` | 1 | `$UIEvents$ItemUIEventJS` |
| client | `LDLibUI.item` | 2 | `$UIEvents$ItemUIEventJS` |
| server | `LDLibUI.item` | 1 | `$UIEvents$ItemUIEventJS` |
| server | `LDLibUI.item` | 2 | `$UIEvents$ItemUIEventJS` |
| client | `LycheeEvents.clickedInfoBadge` | 1 | `$ClickedInfoBadgeEventJS` |
| client | `LycheeEvents.clickedInfoBadge` | 2 | `$ClickedInfoBadgeEventJS` |
| startup | `LycheeEvents.customAction` | 2 | `$CustomActionEventJS` |
| startup | `LycheeEvents.customAction` | 1 | `$CustomActionEventJS` |
| startup | `LycheeEvents.customCondition` | 2 | `$CustomConditionEventJS` |
| startup | `LycheeEvents.customCondition` | 1 | `$CustomConditionEventJS` |
| server | `MEJSEvents.blockCollision` | 1 | `$BlockCollisionEventJS` |
| server | `MEJSEvents.deathMessage` | 1 | `$DeathMessageEventJS` |
| server | `MEJSEvents.durabilityDamage` | 1 | `$ItemDurabilityDamageEventJS` |
| server | `MEJSEvents.entityCollision` | 1 | `$EntityCollisionEventJS` |
| server | `MEJSEvents.entityRandomTeleport` | 1 | `$EntityRandomTeleportEventJS` |
| server | `MEJSEvents.entityStartRiding` | 1 | `$PlayerRideEntityEventJS` |
| server | `MEJSEvents.entityStopRiding` | 1 | `$PlayerStopRidingEventJS` |
| server | `MEJSEvents.newDay` | 1 | `$NewDayEventJS` |
| server | `MEJSEvents.standOnFluid` | 1 | `$StandOnFluidEventJS` |
| server | `MerchantEvents.afterTrade` | 1 | `$AfterTradeEventJS` |
| client | `MerchantEvents.switchTrade` | 1 | `$SwitchTradeEvent` |
| server | `MinestuckEvents.alchemy` | 1 | `$AlchemyEventJS` |
| server | `MinestuckEvents.connectionClosed` | 1 | `$ConnectionClosedJS` |
| server | `MinestuckEvents.connectionCreated` | 1 | `$ConnectionCreatedJS` |
| server | `MinestuckEvents.gristDrops` | 1 | `$GristDropsEventJS` |
| server | `MinestuckEvents.onEntry` | 1 | `$OnEntryEventJS` |
| server | `MoreJSEvents.enchantmentTableChanged` | 1 | `$EnchantmentTableServerEventJS` |
| server | `MoreJSEvents.enchantmentTableEnchant` | 1 | `$PlayerEnchantEventJS` |
| server | `MoreJSEvents.enchantmentTableIsEnchantable` | 1 | `$EnchantmentTableServerEventJS` |
| client | `MoreJSEvents.enchantmentTableTooltip` | 1 | `$EnchantmentTableTooltipEventJS` |
| server | `MoreJSEvents.filterAvailableEnchantments` | 1 | `$FilterAvailableEnchantmentsEventJS` |
| server | `MoreJSEvents.filterEnchantedBookTrade` | 1 | `$FilterEnchantedTradeEventJS` |
| server | `MoreJSEvents.piglinPlayerBehavior` | 1 | `$PiglinPlayerBehaviorEventJS` |
| server | `MoreJSEvents.playerStartTrading` | 1 | `$StartTradingEventJS` |
| server | `MoreJSEvents.structureAfterPlace` | 1 | `$StructureAfterPlaceEventJS` |
| server | `MoreJSEvents.structureLoad` | 1 | `$StructureLoadEventJS` |
| server | `MoreJSEvents.teleport` | 1 | `$EntityTeleportsEventJS` |
| server | `MoreJSEvents.updateAbstractVillagerOffers` | 1 | `$UpdateAbstractVillagerOffersEventJS` |
| server | `MoreJSEvents.updateVillagerOffers` | 1 | `$UpdateVillagerOffersEventJS` |
| server | `MoreJSEvents.updateWandererOffers` | 1 | `$UpdateAbstractVillagerOffersEventJS` |
| startup | `MysticalAgricultureStartupEvents.mob_soul` | 1 | `$MobSoulTypeRegistryEventJS` |
| client | `OriginEvents.OriginBiEntAction` | 2 | `$PlayerEventKjsBiEntityAction` |
| client | `OriginEvents.OriginBiEntAction` | 1 | `$PlayerEventKjsBiEntityAction` |
| server | `OriginEvents.OriginBiEntAction` | 2 | `$PlayerEventKjsBiEntityAction` |
| server | `OriginEvents.OriginBiEntAction` | 1 | `$PlayerEventKjsBiEntityAction` |
| client | `OriginEvents.OriginBiEntCondition` | 1 | `$PlayerEventKjsBiEntityCondition` |
| client | `OriginEvents.OriginBiEntCondition` | 2 | `$PlayerEventKjsBiEntityCondition` |
| server | `OriginEvents.OriginBiEntCondition` | 1 | `$PlayerEventKjsBiEntityCondition` |
| server | `OriginEvents.OriginBiEntCondition` | 2 | `$PlayerEventKjsBiEntityCondition` |
| client | `OriginEvents.OriginBlockAction` | 2 | `$BlockEventKjsBlockAction` |
| client | `OriginEvents.OriginBlockAction` | 1 | `$BlockEventKjsBlockAction` |
| server | `OriginEvents.OriginBlockAction` | 2 | `$BlockEventKjsBlockAction` |
| server | `OriginEvents.OriginBlockAction` | 1 | `$BlockEventKjsBlockAction` |
| server | `OriginEvents.OriginBlockCondition` | 2 | `$BlockEventKjsBlockCondition` |
| server | `OriginEvents.OriginBlockCondition` | 1 | `$BlockEventKjsBlockCondition` |
| server | `OriginEvents.OriginDamageCondition` | 2 | `$DamageEventKjsDamageCondition` |
| server | `OriginEvents.OriginDamageCondition` | 1 | `$DamageEventKjsDamageCondition` |
| client | `OriginEvents.OriginEntAction` | 1 | `$PlayerEventKjsEntityAction` |
| client | `OriginEvents.OriginEntAction` | 2 | `$PlayerEventKjsEntityAction` |
| server | `OriginEvents.OriginEntAction` | 1 | `$PlayerEventKjsEntityAction` |
| server | `OriginEvents.OriginEntAction` | 2 | `$PlayerEventKjsEntityAction` |
| client | `OriginEvents.OriginEntCondition` | 2 | `$PlayerEventKjsEntityCondition` |
| client | `OriginEvents.OriginEntCondition` | 1 | `$PlayerEventKjsEntityCondition` |
| server | `OriginEvents.OriginEntCondition` | 2 | `$PlayerEventKjsEntityCondition` |
| server | `OriginEvents.OriginEntCondition` | 1 | `$PlayerEventKjsEntityCondition` |
| client | `OriginEvents.OriginItemAction` | 2 | `$ItemEventKjsItemAction` |
| client | `OriginEvents.OriginItemAction` | 1 | `$ItemEventKjsItemAction` |
| server | `OriginEvents.OriginItemAction` | 2 | `$ItemEventKjsItemAction` |
| server | `OriginEvents.OriginItemAction` | 1 | `$ItemEventKjsItemAction` |
| client | `OriginEvents.OriginItemCondition` | 2 | `$ItemEventKjsItemCondition` |
| client | `OriginEvents.OriginItemCondition` | 1 | `$ItemEventKjsItemCondition` |
| server | `OriginEvents.OriginItemCondition` | 2 | `$ItemEventKjsItemCondition` |
| server | `OriginEvents.OriginItemCondition` | 1 | `$ItemEventKjsItemCondition` |
| server | `PlayerEvents.spellOnCast` | 1 | `$SpellOnCastEventJS` |
| server | `PlayerEvents.spellPreCast` | 1 | `$SpellPreCastEventJS` |
| server | `PmmoJS.enchant` | 1 | `$EnchantEventJS` |
| server | `PmmoJS.entityDamagePenalty` | 1 | `$EntityDamagePenaltyEventJS` |
| server | `PmmoJS.furnace` | 1 | `$FurnaceEventJS` |
| server | `PmmoJS.internal` | 2 | `$PMMOInternalEventJS` |
| server | `PmmoJS.itemstackDamagePenalty` | 1 | `$ItemStackDamagePenaltyEventJS` |
| server | `PmmoJS.salvage` | 1 | `$SalvageEventJS` |
| server | `PmmoJS.trigger` | 2 | `$PMMOTriggerEventJS` |
| server | `PmmoJS.xp` | 1 | `$XPEventJS` |
| server | `PmmoJS.xpBySkill` | 2 | `$XPEventJS` |
| client | `PresenceJSEvents.build` | 1 | `$PresenceBuildEventJS` |
| client | `PresenceJSEvents.disconnected` | 1 | `$PresenceConnectionEventJS` |
| client | `PresenceJSEvents.join` | 1 | `$PresenceConnectionEventJS` |
| client | `PresenceJSEvents.joinRequest` | 1 | `$PresenceJoinRequestEventJS` |
| client | `PresenceJSEvents.ready` | 1 | `$PresenceConnectionEventJS` |
| client | `PresenceJSEvents.spectate` | 1 | `$PresenceConnectionEventJS` |
| client | `PresenceJSEvents.webhookError` | 1 | `$PresenceWebhookErrorEventJS` |
| client | `PresenceJSEvents.webhookResponse` | 1 | `$PresenceWebhookResponseEventJS` |
| server | `ProjectileEvents.shoot` | 1 | `$ProjectileShootEventJS` |
| server | `PufferfishSkillsEvents.categoryLock` | 1 | `$CategoryLockEventJS` |
| server | `PufferfishSkillsEvents.categoryUnlock` | 1 | `$CategoryUnlockEventJS` |
| server | `PufferfishSkillsEvents.skillLock` | 1 | `$SkillLockEventJS` |
| server | `PufferfishSkillsEvents.skillRepeatUnlock` | 1 | `$SkillRepeatUnlockEventJS` |
| server | `PufferfishSkillsEvents.skillScreenClose` | 1 | `$SkillScreenCloseEventJS` |
| server | `PufferfishSkillsEvents.skillUnlock` | 1 | `$SkillUnlockEventJS` |
| client | `REIEvents.add` | 2 | `$AddREIEventJS<(any), (any)>` |
| client | `REIEvents.hide` | 2 | `$HideREIEventJS<(any), (any)>` |
| client | `RenderEntityEvents.afterRender` | 1 | `$RenderEntityEventJS$After` |
| client | `RenderEntityEvents.beforeRender` | 1 | `$RenderEntityEventJS$Before` |
| server | `SanityEvents.equippedSource` | 2 | `$SanityEquippedSourceEventJS` |
| server | `SanityEvents.itemSource` | 2 | `$SanityItemSourceEventJS` |
| server | `SanityEvents.trigger` | 2 | `$SanityTriggerEventJS` |
| server | `TFCEvents.animalProduct` | 1 | `$AnimalProductEventJS` |
| server | `TFCEvents.collapse` | 1 | `$CollapseEventJS` |
| server | `TFCEvents.createChunkDataProvider` | 2 | `$CreateChunkDataProviderEventJS` |
| server | `TFCEvents.douseFire` | 1 | `$DouseFireEventJS` |
| server | `TFCEvents.limitContainer` | 2 | `$ContainerLimiterEventJS` |
| server | `TFCEvents.log` | 1 | `$LoggingEventJS` |
| server | `TFCEvents.prospect` | 1 | `$ProspectedEventJS` |
| server | `TFCEvents.startFire` | 1 | `$StartFireEventJS` |
| client | `TaCZClientEvents.playerAim` | 1 | `$LocalPlayerAimEvent` |
| client | `TaCZClientEvents.playerMelee` | 1 | `$LocalPlayerMeleeEvent` |
| client | `TaCZClientEvents.playerReload` | 1 | `$LocalPlayerReloadEvent` |
| client | `TaCZClientEvents.playerShoot` | 1 | `$LocalPlayerShootEvent` |
| server | `TaCZServerEvents.entityAim` | 1 | `$LivingEntityAimEvent` |
| server | `TaCZServerEvents.entityMelee` | 1 | `$LivingEntityMeleeEvent` |
| server | `TaCZServerEvents.entityReload` | 1 | `$LivingEntityReloadEvent` |
| server | `TaCZServerEvents.entityShoot` | 1 | `$LivingEntityShootEvent` |
| server | `TimelessGunEvents.ammoHitBlock` | 2 | `$GunKubeJSEvents$AmmoHitBlockEventJS` |
| server | `TimelessGunEvents.ammoHitBlock` | 1 | `$GunKubeJSEvents$AmmoHitBlockEventJS` |
| server | `TimelessGunEvents.attachmentProperty` | 2 | `$GunKubeJSEvents$AttachmentPropertyEventJS` |
| server | `TimelessGunEvents.attachmentProperty` | 1 | `$GunKubeJSEvents$AttachmentPropertyEventJS` |
| client | `TimelessGunEvents.entityHurtByGunPost` | 2 | `$GunKubeJSEvents$EntityHurtByGunPostEventJS` |
| client | `TimelessGunEvents.entityHurtByGunPost` | 1 | `$GunKubeJSEvents$EntityHurtByGunPostEventJS` |
| server | `TimelessGunEvents.entityHurtByGunPost` | 2 | `$GunKubeJSEvents$EntityHurtByGunPostEventJS` |
| server | `TimelessGunEvents.entityHurtByGunPost` | 1 | `$GunKubeJSEvents$EntityHurtByGunPostEventJS` |
| client | `TimelessGunEvents.entityHurtByGunPre` | 1 | `$GunKubeJSEvents$EntityHurtByGunPreEventJS` |
| client | `TimelessGunEvents.entityHurtByGunPre` | 2 | `$GunKubeJSEvents$EntityHurtByGunPreEventJS` |
| server | `TimelessGunEvents.entityHurtByGunPre` | 1 | `$GunKubeJSEvents$EntityHurtByGunPreEventJS` |
| server | `TimelessGunEvents.entityHurtByGunPre` | 2 | `$GunKubeJSEvents$EntityHurtByGunPreEventJS` |
| client | `TimelessGunEvents.entityKillByGun` | 2 | `$GunKubeJSEvents$EntityKillByGunEventJS` |
| client | `TimelessGunEvents.entityKillByGun` | 1 | `$GunKubeJSEvents$EntityKillByGunEventJS` |
| server | `TimelessGunEvents.entityKillByGun` | 2 | `$GunKubeJSEvents$EntityKillByGunEventJS` |
| server | `TimelessGunEvents.entityKillByGun` | 1 | `$GunKubeJSEvents$EntityKillByGunEventJS` |
| client | `TimelessGunEvents.gunDraw` | 2 | `$GunKubeJSEvents$GunDrawEventJS` |
| server | `TimelessGunEvents.gunDraw` | 2 | `$GunKubeJSEvents$GunDrawEventJS` |
| client | `TimelessGunEvents.gunFinishReload` | 2 | `$GunKubeJSEvents$GunFinishReloadEventJS` |
| client | `TimelessGunEvents.gunFinishReload` | 1 | `$GunKubeJSEvents$GunFinishReloadEventJS` |
| server | `TimelessGunEvents.gunFinishReload` | 2 | `$GunKubeJSEvents$GunFinishReloadEventJS` |
| server | `TimelessGunEvents.gunFinishReload` | 1 | `$GunKubeJSEvents$GunFinishReloadEventJS` |
| client | `TimelessGunEvents.gunFire` | 2 | `$GunKubeJSEvents$GunFireEventJS` |
| client | `TimelessGunEvents.gunFire` | 1 | `$GunKubeJSEvents$GunFireEventJS` |
| server | `TimelessGunEvents.gunFire` | 2 | `$GunKubeJSEvents$GunFireEventJS` |
| server | `TimelessGunEvents.gunFire` | 1 | `$GunKubeJSEvents$GunFireEventJS` |
| client | `TimelessGunEvents.gunFirePost` | 2 | `$GunKubeJSEvents$GunFirePostEventJS` |
| client | `TimelessGunEvents.gunFirePost` | 1 | `$GunKubeJSEvents$GunFirePostEventJS` |
| server | `TimelessGunEvents.gunFirePost` | 2 | `$GunKubeJSEvents$GunFirePostEventJS` |
| server | `TimelessGunEvents.gunFirePost` | 1 | `$GunKubeJSEvents$GunFirePostEventJS` |
| client | `TimelessGunEvents.gunFireSelect` | 1 | `$GunKubeJSEvents$GunFireSelectEventJS` |
| client | `TimelessGunEvents.gunFireSelect` | 2 | `$GunKubeJSEvents$GunFireSelectEventJS` |
| server | `TimelessGunEvents.gunFireSelect` | 1 | `$GunKubeJSEvents$GunFireSelectEventJS` |
| server | `TimelessGunEvents.gunFireSelect` | 2 | `$GunKubeJSEvents$GunFireSelectEventJS` |
| client | `TimelessGunEvents.gunMelee` | 1 | `$GunKubeJSEvents$GunMeleeEventJS` |
| client | `TimelessGunEvents.gunMelee` | 2 | `$GunKubeJSEvents$GunMeleeEventJS` |
| server | `TimelessGunEvents.gunMelee` | 1 | `$GunKubeJSEvents$GunMeleeEventJS` |
| server | `TimelessGunEvents.gunMelee` | 2 | `$GunKubeJSEvents$GunMeleeEventJS` |
| client | `TimelessGunEvents.gunReload` | 1 | `$GunKubeJSEvents$GunReloadEventJS` |
| client | `TimelessGunEvents.gunReload` | 2 | `$GunKubeJSEvents$GunReloadEventJS` |
| server | `TimelessGunEvents.gunReload` | 1 | `$GunKubeJSEvents$GunReloadEventJS` |
| server | `TimelessGunEvents.gunReload` | 2 | `$GunKubeJSEvents$GunReloadEventJS` |
| client | `TimelessGunEvents.gunShoot` | 1 | `$GunKubeJSEvents$GunShootEventJS` |
| client | `TimelessGunEvents.gunShoot` | 2 | `$GunKubeJSEvents$GunShootEventJS` |
| server | `TimelessGunEvents.gunShoot` | 1 | `$GunKubeJSEvents$GunShootEventJS` |
| server | `TimelessGunEvents.gunShoot` | 2 | `$GunKubeJSEvents$GunShootEventJS` |
| client | `TimelessGunEvents.swapItemWithOffHand` | 1 | `$GunKubeJSEvents$SwapItemWithOffHandEventJS` |
| client | `TooltipJSEvents.gatherComponents` | 2 | `$GatherComponentsEventJS` |
| client | `TooltipJSEvents.gatherComponents` | 1 | `$GatherComponentsEventJS` |
| client | `TooltipJSEvents.renderToolTip` | 2 | `$RenderTooltipEventJS` |
| client | `TooltipJSEvents.renderToolTip` | 1 | `$RenderTooltipEventJS` |
