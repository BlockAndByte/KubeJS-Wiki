---
title: "Event registration and delivery"
topic_id: addon.probejs.listeners
kind: reference
addon_id: probejs
section: Addons
---

Requires [ProbeJS 7.0.0](https://modrinth.com/mod/probejs/version/oiljyqSe).

## What it does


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
