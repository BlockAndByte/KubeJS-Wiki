---
title: "Global names by script folder"
topic_id: addon.probejs.globals
kind: reference
addon_id: probejs
section: Addons
---

Requires [ProbeJS 7.0.0](https://modrinth.com/mod/probejs/version/oiljyqSe).

## What it does

Check which names are available in the script folder you use. An object can be present in one folder and missing in another.

## Which script folders can use these names?

Each group lists the mods loaded together. A name appears only where it resolved to a non-null value in a running world or during script loading. Dependencies can supply names too. Check the individual addon articles for tested method calls. Omitted names and folders may still work.

### apotheosis, apotheosisjs, apothic-attributes, patchouli, placebo

**startup, server, client**

`ApothAffix`, `ApothAttributes`, `ApothEnchant`, `ApothGem`, `ApothSpawner`

### ars-nouveau, arsjs, curios, geckolib, patchouli

**startup, server, client**

`ArsColor`, `ArsCrushOutput`, `ArsMana`, `ArsRegistry`, `ArsSource`, `ArsSpell`

### athena-ctm, ender-io-custom-capacitors, enderio, kubejs-enderio

**server**

`EnderIOBonusType`, `MobCategory`

### lychee, lycheejs, pmmo-js, project-mmo

**startup, server, client**

`BlockPredicate`, `Contextual`, `DoubleBounds`, `EventType`, `IntBounds`, `InteractionResult`, `LocationPredicate`, `LootContextParams`, `LycheeLootContextParams`, `LycheeReference`, `ModifierDataType`, `ObjectType`, `PMMOInternalType`, `PMMOPerkSide`, `Post`, `ReqType`

**server**

`CustomReqMap`, `SalvageBuilder`

**startup, server**

`NbtPathBuilder`, `PmmoHelper`, `TagBuilder`

**server, client**

`SKillHelper`, `SkillHelper`

### create-classic, create-heat-js, create-integration-classic, create-vintage-improvements, jei, mezz-config, vintage-kubejs

**startup, server, client**

`BlockState`, `HeatLevel`

### forbidden-arcanus, forbidden-arcanus-js, valhelsia-core

**startup, server**

`EssencesDefinition`, `MagicCircleConfig`, `RitualResults`

### create, createjs

**startup, server, client**

`CreateFluid`, `CreateItem`, `CreateLogistics`, `CreateProcessingOutput`, `CreateRailways`

### curios, kubejs-curios, mantle, mantlejs

**startup, server, client**

`BookElement`, `BookPage`, `BookScreen`, `BookTextComponentData`, `BookTextData`, `BuiltinTransformer`, `CurioCapability`, `CuriosApi`, `CuriosJSCapabilityBuilder`, `CuriosRenderer`, `ImageData`, `ModelResourceLocation`, `OverlayTexture`

### create, create-diesel-generators, kubejs-create, kubejs-diesel-generators

**startup, server, client**

`CreateItem`

### alchemistry, alchemylib, chemlib, kubejs-alchemistry-chemlib

**startup, server, client**

`Compound`, `Element`, `MatterState`, `MetalType`

### advancementjs, better-advancements-api, chatjs, eventjs, kubejs-additions, kubejs-eyejs, lootjs, moreeventsjs, morejs

**server**

`AdvHelper`, `Bounds`, `CustomTriggers`, `FrameType`, `GameMode`, `openai`, `RequirementsStrategy`

**startup, server, client**

`Collectors`, `Comparator`, `EnchantmentInstance`, `Feature`, `ForgeItemFilter`, `Interval`, `ItemFilter`, `LootEntry`, `LootType`, `MoreJS`, `Optional`, `Structures`, `TradeItem`, `VillagerUtils`

### create, kubejs-create, kubejs-create-automation, ponder-kjs

**startup, server, client**

`FanUtils`

**client**

`ParrotElement`, `PonderInput`, `PonderInputWindowElement`, `PonderPalette`, `PonderPointing`

### alloy-smelter, alloy-smelter-js

**startup, server, client**

`$AlloySmelterApi`

### curios, geckolib, goety, kubejs-goety

**server**

`GoetyResearch`

### configuration, gregtechceu-modern, kubejs-gt-dynamic-render, ldlib, more-gt-material-flags

**startup, server, client**

`AnimationTexture`, `ArmorProperty`, `BakedModelRenderer`, `BlockSelectorWidget`, `BlockUIFactory`, `ButtonWidget`, `CapeRegistry`, `ChanceLogic`, `ChemicalHelper`, `CleanroomType`, `CodeEditorWidget`, `ColorPattern`, `ColorRectTexture`, `CraftingComponent`, `DialogWidget`, `DraggableScrollableWidgetGroup`, `DraggableWidgetGroup`, `EditorLanguageDefinition`, `EditorLanguages`, `EnergyStack`, `FactoryBlockPattern`, `FillDirection`, `FluidStorage`, `FluidTransferHelper`, `GCYMBlocks`, `GCYMMachines`, `GTBlocks`, `GTCapes`, `GTCEu`, `GTCEuAPI`, `GTCraftingComponents`, `GTDikeBlockDefinition`, `GTDynamicRenders`, `GTElements`, `GTFluidAttributes`, `GTFluidBuilder`, `GTFluidState`, `GTFluidStorageKeys`, `GTItems`, `GTLayerPattern`, `GTMachineModels`, `GTMachines`, `GTMachineUtils`, `GTMaterialBlocks`, `GTMaterialFlags`, `GTMaterialIconSet`, `GTMaterialIconType`, `GTMaterialItems`, `GTMaterialRegistry`, `GTMaterials`, `GTMedicalConditions`, `GTModelProperties`, `GTModels`, `GTMultiMachines`, `GTOres`, `GTOreVein`, `GTRecipeCategories`, `GTRecipeModifiers`, `GTRecipeTypes`, `GTRegistries`, `GTSoundEntries`, `GTToolType`, `GTValues`, `GTWorldGenLayers`, `GuiPos`, `GuiSize`, `GuiTextureGroup`, `GuiTextures`, `HazardProperty`, `ImageWidget`, `IOEnergyStack`, `ItemGenerationCondition`, `ItemStackTexture`, `ItemStackTransfer`, `ItemTransferHelper`, `ItemUIFactory`, `KubeJSDynamicRender`, `LabelWidget`, `MachineConstructors`, `MachineModifiers`, `MaterialEntry`, `MedicalCondition`, `ModifierFunction`, `ModularUI`, `MoreGTMaterialFlags`, `MultiblockShapeInfo`, `NBTPredicates`, `OverclockingLogic`, `PartAbility`, `PhantomFluidWidget`, `PhantomSlotWidget`, `Predicates`, `ProgressTexture`, `ProgressWidget`, `PropertyKey`, `RecipeCapability`, `ResourceBorderTexture`, `ResourceTexture`, `RotationState`, `SceneWidget`, `SelectableWidgetGroup`, `ShaderTexture`, `SlotWidget`, `SwitchWidget`, `Symptom`, `TabButton`, `TabContainer`, `TagPrefix`, `TankWidget`, `TextBoxWidget`, `TextFieldWidget`, `TextTexture`, `TextType`, `ToolProperty`, `TreeListWidget`, `UIProject`, `Vector3f`, `Widget`, `WidgetGroup`

### geckolib, infiniverse, kubejsminestuck, minestuck

**startup, server, client**

`DeployList`, `GristAmount`, `GristSet`

### ae2, applied-kubejs, custommeteorjs, farmers-delight, guideme, kubejs-delight

**startup, server, client**

`AE2`, `AE2Compat`, `AE2Crafting`, `AE2Debug`, `AE2Devices`, `AE2Keys`, `AE2Network`, `AE2Progression`, `AE2Recipes`, `AE2Utils`, `AppliedKJS`, `AppliedKJSCompat`, `AppliedKJSCrafting`, `AppliedKJSDebug`, `AppliedKJSDevices`, `AppliedKJSKeys`, `AppliedKJSNetwork`, `AppliedKJSProgression`, `AppliedKJSRecipes`, `AppliedKJSUtils`

### apocalypselib, custom-rarity, entityjs, geckojs, geckolib, hpslib, machineryjs, merchantjs, rangedjs

**startup, server, client**

`DataTickets`, `EasingType`, `EntityJSUtils`, `EquipmentSlot`, `GeoItem`, `MerchantJSUtils`, `RawAnimation`

### auratip, guijs, keybindjs, keyboardjs, kubejs_structure_preview, modifyjs, oelib, pops, render-js, tooltipjs

**startup, server, client**

`Actions`, `GLFW`, `GUIEvents`, `GuiJS`, `GuiJSNetwork`, `KeyBindUtil`, `Keyboard`, `KeyModifier`, `Keys`, `MJSRenderUtils`, `RadialMenus`, `RenderObjectManager`, `RenderSystem`, `StructurePreview`, `SwitchMap`, `Tesselator`, `TipAnimations`, `TipText`, `TipTriggers`, `TipVars`, `tjs$KeyMappingUtil`, `tjs$TooltipUtil`, `TryCatchPipe`

### jei, jei-kubejs, kubeloader, mezz-config

**startup, server, client**

`ContentPacks`, `KLM`, `KLUtils`, `ModGen`, `PackGen`, `Perf`, `Registries`

**client**

`JEIKubeJS`

### capejs, kubejs-assets-override, musicjs, presencejs, startres, webkit, worldjs-kubejs-addon

**startup, server, client**

`Music`

**client**

`PresenceJS`, `WorldJS`

### kube_packages

**startup, server, client**

`KubePackages`

### classjs, configjs, enchantjs, filesjs, javascriptjs, kube-utils, kubejs-csv, netjs-kubejs-addon, randomjs

**startup**

`ClassCreator`

**startup, server, client**

`ConfigJS`, `CsvIO`, `JSIO`, `Ku`, `NetJS`

**server**

`FilesJS`

### kaleidoscope-cookery, kubejs-kaleidoscope

**startup, server, client**

`KCookery`, `KCookerySoupBase`

### cucumber, extended-crafting, kubejs-extended-crafting, kubejs-natures-aura, natures-aura, patchouli

**startup, server, client**

`AuraBlock`, `AuraChunk`, `AuraItem`

### cucumber, kubejs-mystical-agriculture, mystical-agriculture

**startup, server, client**

`Crop`, `CropRecipes`, `CropTextures`, `CropTier`, `CropType`, `MobSoulUtils`

### advancementjs, better-advancements-api, chatjs, eventjs, kubejs-additions, kubejs-eyejs, lootjs, moreeventsjs, morejs

**startup, client**

`NativeEvents`

### easy-npc-core, kubejs-easynpc

**server**

`EasyNPC`

**startup, server**

`ScriptGoalBuilder`

**startup**

`ScriptObjectiveBuilder`

### cc-tweaked, kubejs-pluscc-tweaked, kubejs-projecte-fork, projecte

**startup, server, client**

`ProjectE`

### animationjs, botania, curios, kubejs-botania, lios-player-animator-api, patchouli, playeranimator

**startup, server, client**

`CorporeaHelper`, `ManaHandler`

### ex-deorum, geckolib, kubejs-ex-deorum, kubejs-sanity, sanity-descent-into-madness

**startup, server, client**

`ActiveSanitySources`, `exdeorum`, `ExDeorumKJS`, `SanityConfig`, `SanityEquippedSource`, `SanityEquippedSourceBuilder`, `SanityEventType`, `SanityHelper`, `SanityIndicatorLocation`, `SanityItemSource`, `SanityItemSourceBuilder`, `SanityPassiveArmorItem`, `SanityProcessor`, `SanitySourceItem`

### curios, geckolib, irons-lib, irons-spells-n-spellbooks, isskjs, modonomicon, occultism, occultism-kubejs, playeranimator, smartbrainlib

**startup, server, client**

`CastType`, `GustDefenseGoal`, `IronsSpellsParticleHelper`, `ISSAnimationHolder`, `ISSPotionRegistry`, `ISSUtils`, `ItemTags`, `Player`, `Potions`, `SchoolRegistry`, `Spell`, `SpellBarrageGoal`, `SpellData`, `SpellRarity`, `SpellRegistry`, `TargetEntityCastData`, `WarlockAttackGoal`, `WispAttackGoal`, `WizardAttackGoal`, `WizardRecoverGoal`, `WizardSupportGoal`

### recipe-stages-js

**startup, server, client**

`RecipeStaging`

### mutil, pufferfishskillsjs, puffish-skills, tetra, tetra-data-kubejs

**startup, server, client**

`CategoryWrapper`, `PufferfishSkills`, `RepeatableSkills`, `SkillExperience`, `SkillRewards`, `SkillWrapper`

### kubejs-tfc, patchouli, terrafirmacraft

**startup, server, client**

`TFC`

### cucumber, cucumberjs, mantle, tconstructjs, tinkers-construct

**startup, server, client**

`MaterialRecipeBuilder`, `MaterialSmeltingRecipeBuilder`, `SimpleTCon`, `TinkerDamageHelper`, `TinkerSlotType`, `TinkerToolStats`

### tactical-js, tacz-js, tacz-lesraisins-tactical-equipements, timeless-and-classics-zero

**startup, server, client**

`GunProperties`, `GunSmithTableResultInfo`, `TaCZJSUtils`, `TimelessItem`

## Script method checks

These results cover the arguments and conditions described below.

### Actions (server)

Registered actions with and without an argument map returned action objects. The test did not execute the actions.

Checked `register`, `of`.

### AE2Compat (server)

The version map contained entries.

Checked `versionMatrix`.

### AE2Crafting (server)

Canceling an unknown job returned false. Planning and submission at an unconnected position returned results. No crafting job was verified.

Checked `cancelSubmittedCraft`, `plan`, `submitViaHost`.

### AE2Debug (server)

The local JSON report included stats, grids and threshold watches.

Checked `dumpSummaryToFile`.

### AE2Devices (server)

The crafting terminal class name matched. A Java string class name did not.

Checked `isTerminalMenuClass`.

### AE2Keys (server)

The wrappers distinguished an apple from a bucket of water by key type. Formatting 12 apples included the quantity.

Checked `wrapItem`, `wrapFluid`, `prettyAmount`.

### AE2Recipes (server)

All four removal helpers failed on this build. Each tried to cast a Java HashMap to RecipeFilter. The inscriber recipe count stayed unchanged. In the same recipe event, `event.remove({ type: 'ae2:inscriber' })` removed all inscriber recipes.

Checked `removeByInputContains`, `removeByOutput`, `removeByPredicateJsonContains`, `removeByType`.

### AE2Utils (server)

The controller and certus quartz crystal were recognized. Stone and paper were rejected. The block, item and part ID maps were empty in this build, while the tag map contained entries.

Checked `ae2BlockIds`, `ae2ItemIds`, `ae2PartIds`, `ae2Tags`, `isAe2Block`, `isAe2Item`.

The messages appeared in the server log at INFO and WARN respectively.

Checked `info`, `warn`.

The error logger emitted exactly the requested diagnostic.

Checked `error`.

### ApothAffix (server)

On an epic diamond sword, the festive sword affix read back at 0.5 and removal succeeded. The custom name read back as Blade. A rarity material resolved to the original rarity. All six loot factories returned nonempty stacks. Both clearing methods left no affixes. The type query was checked for a returned list only.

Checked `applyAffix`, `getAffixLevel`, `hasAffixes`, `getName`, `setName`, `removeAffix`, `parseApothId`, `getAffixesByType`, `getRarityMaterial`, `getMaterialRarity`, `createLootItem`, `createLootItemWithCategory`, `createRandomLootItem`, `clearAffixes`.

A random boss was created and both specified husks had distinct IDs. Copying from an ordinary bow to an arrow returned normally.

Checked `spawnBoss`, `copyToProjectile`.

### ApothAttributes (server)

The attribute list contained entries. A pig’s maximum health rose from 10 to 18 when the base value changed. With 10 incoming damage, armor and protection each reduced the calculated result in separate checks.

Checked `getAllAttributeIds`, `getValue`, `getBaseValue`, `setBaseValue`, `getDamageAfterArmor`, `getArmorDamageReduction`, `getDamageAfterProtection`, `getProtDamageReduction`.

### ApothEnchant (server)

The returned seed differed from the old value and matched the updated player seed.

Checked `rerollPlayerSeed`.

A bookshelf returned a nonempty stats map. Blacklisting poison and extending speed returned without error. Potion behavior was outside this check.

Checked `getBlockStats`, `blacklistCharmEffect`, `extendCharmEffect`.

### ApothGem (server)

A rare Brawler’s Gem fit a diamond sword. Removing it returned the gem and left zero socketed gems. Inserting it again and clearing returned one gem.

Checked `createGem`, `canSocket`, `socketGem`, `removeGem`, `clearGems`.

### ApothSpawner (server)

A newly placed spawner returned null. Setting its spawn data to a cow changed the result to minecraft:cow.

Checked `getEntityId`.

### AppliedKJSCompat (server)

Both dependencies were detected, the plugin version was nonempty and an unknown feature returned false.

Checked `isAe2Loaded`, `isKubeJsLoaded`, `pluginVersion`, `hasFeature`.

### AppliedKJSCrafting (server)

With no CPUs, both planning and submission returned objects. Canceling an unknown job returned false.

Checked `cancelSubmittedCraft`, `plan`, `submitViaHost`, `cpus`.

### AppliedKJSDebug (server)

The grid list was empty and the statistics map contained entries.

Checked `grids`, `stats`.

The local JSON report included stats, grids and threshold watches.

Checked `dumpSummaryToFile`.

### AppliedKJSDevices (server)

The crafting terminal class name matched.

Checked `isTerminalMenuClass`.

Inspecting the player position away from a device returned a result object.

Checked `inspect`.

### AppliedKJSKeys (server)

The water key retained its fluid type and compared equal after wrapping its raw key. Wrapping a generic stack returned an object and formatting its amount produced text.

Checked `wrap`, `wrapFluid`, `prettyAmount`.

### AppliedKJSNetwork (server)

A threshold watch registered even for a missing grid ID. Listing and clearing watches each reported one. Registration alone does not confirm a working grid.

Checked `watchThreshold`, `thresholdWatches`, `clearThresholdWatches`.

An unknown grid and an unconnected position both returned objects. Check the contents before assuming a grid exists.

Checked `grid`, `gridAt`.

### AppliedKJSProgression (server)

Granting the example milestone returned true and its ID appeared in the player’s milestone list.

Checked `grantMilestone`, `milestones`.

### AppliedKJSRecipes (server)

All four removal helpers failed on this build. Each tried to cast a Java HashMap to RecipeFilter. The inscriber recipe count stayed unchanged. In the same recipe event, `event.remove({ type: 'ae2:inscriber' })` removed all inscriber recipes.

Checked `removeByInputContains`, `removeByOutput`, `removeByPredicateJsonContains`, `removeByType`.

### AppliedKJSUtils (server)

The controller and certus quartz crystal were recognized. Stone and paper were rejected. The block, item and part ID maps were empty in this build, while the tag map contained entries.

Checked `ae2BlockIds`, `ae2ItemIds`, `ae2PartIds`, `ae2Tags`, `isAe2Block`, `isAe2Item`.

The messages appeared in the server log at INFO and WARN respectively.

Checked `info`, `warn`.

The error logger emitted exactly the requested diagnostic.

Checked `error`.

### ArsRegistry (server)

The short name `glyph_heal` resolved to the Ars Nouveau ID. The healing glyph and manipulation school resolved, as did the first listed perk, ritual and sound. A missing glyph returned null. Its cost, enabled and tier setters all returned false. This checks rejection only.

Checked `getGlyph`, `parseArsId`, `getSchool`, `getAllPerkIds`, `getAllRitualIds`, `getAllSoundIds`, `getPerk`, `getRitual`, `getSound`, `setGlyphCost`, `setGlyphEnabled`, `setGlyphTier`.

### AuraBlock (server)

The nature altar accepted Overworld aura and reported a positive capacity and a color. Storing 20 then draining 7 left a net increase of 13. Simulating the operations left storage unchanged.

Checked `getMaxAura`, `getAuraColor`, `isAcceptableType`, `getStoredAura`, `storeAura`, `drainAura`.

### AuraChunk (server)

Within radius 16, storing 100 and draining 20 raised the total by 80. Simulated changes left it unchanged. The type and spot queries returned values. Restoring the chunk from its own saved data preserved the reading. The dirty flag was requested without a restart check.

Checked `getAuraInArea`, `storeAura`, `drainAura`, `getAuraChunk`, `serializeNBT`, `deserializeNBT`, `markDirty`, `getType`, `getHighestSpot`, `getLowestSpot`, `getSpotAmountInArea`, `getAuraAndSpotAmountInArea`, `triangulateAuraInArea`.

### AuraItem (server)

The aura cache accepted Overworld aura and reported a positive capacity and a color. Storing 20 then draining 7 left a net increase of 13. Simulating the operations left storage unchanged.

Checked `getMaxAura`, `getAuraColor`, `isAcceptableType`, `getStoredAura`, `storeAura`, `drainAura`.

### BakedModelRenderer (client)

All five calls accepted a stone model and left the pose stack balanced. Screen output was not inspected.

Checked `renderModel`.

### BlockPredicate (server)

The empty JSON form and a list containing stone each produced a predicate.

Checked `create`, `of`.

### BookElement (client)

Four image forms, two item forms, the text elements, tooltip, listing, structure, arrow, toggle and selection returned objects. The five-argument item test selected the Java signature explicitly. Both page-icon link forms rejected a standalone page without a parent section. This checked construction and missing-parent behavior only.

Checked `image`, `item`, `text`, `textComponent`, `listingLeft`, `tooltip`, `structure`, `arrow`, `animationToggle`, `selection`, `pageIconLink`.

### Bounds (server)

All six factories returned a Bounds object. This check covered construction only.

Checked `any`, `atLeast`, `atMost`, `between`, `exactly`, `of`.

### Compound (server)

ChemLib water was a liquid compound with two component entries. Its color, description and effects were available. Iron did not count as a compound.

Checked `getColor`, `getComponents`, `getDescription`, `getEffects`, `getMatterState`, `isCompound`.

### ConfigJS (server)

Looking up SOUTH returned that direction without changing the config default of NORTH.

Checked `getOtherValueFromEnumConfig`.

### ContentPacks (server)

The shared value apple was visible through all four lookups on the server. A missing content pack had no metadata and was not loaded.

Checked `type`, `putShared`, `getShared`, `getAllSharedFor`, `getAllSharedForCurrent`, `getAllMetadata`, `getMetadata`, `isLoaded`.

### Contextual (server)

The JSON kept the half-chance, rain condition, logical combinations, difficulty, direction, command comparison, location predicate and time period. Integer time and result values became equal lower and upper bounds. Ranges kept their distinct endpoints.

Checked `and`, `chance`, `create`, `difficulty`, `direction`, `execute`, `location`, `not`, `or`, `time`, `weather`.

### CreateFluid (server)

The ID and both stack overloads preserved 250 mB of water. Setting the tag amount to 500 gave 500 mB. `tagIngredient` used 1,000 mB.

Checked `of`, `tag`, `tagIngredient`.

### CreateItem (server)

In CreateJS, the default output chance was 1 and explicit chances of 0.5 and 0.25 were preserved.

Checked `of`, `chance`.

The explicit Object and float overload resolved a diamond hoe from its ID and preserved a 0.75 chance.

Checked `of`.

### CreateLogistics (server)

A parcel kept the diamond hoe. Exact address matching distinguished Barn from Mill. Setting an address to Workshop then clearing it yielded an empty string. With no network, the stock and both summaries were empty. `broadcastRequest` returned true even though no network appeared and stock stayed at zero. Its return value alone cannot confirm delivery.

Checked `createPackage`, `isPackage`, `getPackageAddress`, `getPackageContents`, `matchAddress`, `matchPackageAddress`, `setPackageAddress`, `clearPackageAddress`, `getAllNetworkIds`, `getNetwork`, `getNetworkStock`, `getNetworkSummary`, `broadcastRequest`.

### CreateProcessingOutput (server)

For a diamond hoe the default chance was 1. The two explicit chance forms returned 0.5 and 0.25.

Checked `of`, `chance`.

### CreateRailways (server)

With no trains or stations, the lists and name search were empty. The station and train ID lookups returned null.

Checked `getTrains`, `getStations`, `findStation`, `getTrain`, `findTrainsByName`.

### CurioCapability (server)

Creating a capability returned a non-null object.

Checked `create`.

### CuriosJSCapabilityBuilder (server)

The builder returned a distinct capability object in the same run.

Checked `create`.

### CustomReqMap (server)

With mining at level 3, a requirement of 4 failed and listed one unmet skill. Replacing it with level 2 passed. Removing it cleared the entry.

Checked `addCustomReqObject`, `getCustomRequirement`, `SkillsNotMet`, `meetReq`, `replaceCustomReqObject`, `removeCustomReqObject`, `getCustomRequirements`.

### CustomTriggers (server)

A trigger created with `AdvJSEvents.trigger` resolved by its registered ID. The unregistered control logged a missing-trigger error despite returning a non-null object.

Checked `of`.

### DoubleBounds (server)

The single value 1.5 gave two equal bounds. JSON for the range from 1.5 to 4.5 passed `isDoubleBounds`. Both JSON overloads raised `Not a JSON Primitive`.

Checked `of`, `isDoubleBounds`.

### EasyNPC (server)

Both spawn forms loaded a chicken NPC from `easy_npc:api/preset/base/chicken.npc.snbt`. Use a preset path here. The entity ID by itself was rejected. Both NPCs despawned after the UUID lookup. Action and condition builders returned objects. Missing preset and identifier checks returned false and an empty list respectively.

Checked `action`, `condition`, `scriptAction`, `scriptActionWithArgs`, `customCondition`, `actionContext`, `actionContextFor`, `actionSet`, `conditionSet`, `listPresets`, `presetExists`, `findByIdentifier`, `spawn`, `spawnOptions`, `get`, `findLoaded`.

Deleting a deliberately absent world preset returned a failure result carrying the requested ID. No existing preset was deleted.

Checked `deleteWorldPreset`.

### Element (server)

ChemLib iron returned Fe, atomic number 26, group 8 and period 4. Its state was SOLID and its type was METAL. The group name, color and effects were available. Water did not count as an element.

Checked `getAbbreviation`, `getAtomicNumber`, `getColor`, `getEffects`, `getGroup`, `getGroupName`, `getMatterState`, `getMetalType`, `getPeriod`, `isArtificial`, `isElement`.

### ExDeorumKJS (server)

All six provider and block input constructors returned objects.

Checked `constant`, `uniform`, `binomial`, `block`, `blockTag`, `blockPredicate`.

### GoetyResearch (server)

Granting a registered research entry added it to the player list. Revoking it cleared the membership check.

Checked `has`, `grant`, `getAll`, `revoke`.

### GuiJS (client)

Refreshing retained the locally saved name.

Checked `refresh`.

The integrated server rejected `guijs:kube_data` as an unknown message ID. A subsequent KubeJS control message arrived.

Checked `sendDataToServer`.

### GuiJSNetwork (client)

A client-side save to slot zero appeared in both the individual lookup and the list. A null wardrobe update returned safely. No skin download was attempted.

Checked `getSavedSkin`, `getSavedSkins`, `saveSkinToList`, `updateSkin`.

The integrated server rejected `guijs:save_skin` as an unknown message ID. The ordinary KubeJS network control reached the same server.

Checked `saveSkinToServer`.

### IntBounds (server)

The integer overload created a range from 5 to 5. Its JSON passed `isIntBounds`, but the `JsonElement` and `JsonObject` overloads both threw `Not a JSON Primitive` for that same object. Use the integer overload for a single value.

Checked `of`, `isIntBounds`.

### Interval (server)

Use the object returned by `Interval.min(2)` or `Interval.max(3)`. The lower bound included 2 and the upper bound included 3. For `Interval.between(2, 3)`, the squared distance 4 matched and 10 did not. Both vanilla conversions returned objects and the text representation was nonempty.

Checked `min`, `max`, `between`, `matches`, `matchesSqr`, `getVanillaInt`, `getVanillaDoubles`, `toString`.

### JEIKubeJS (client)

The client accepted a diamond hoe recipe ID and the crafting recipe type. This does not confirm synchronization with another client.

Checked `syncRecipeIds`, `syncRecipeTypes`.

### JSIO (server)

The configured suffix list was nonempty.

Checked `getAllowSuffix`.

### KeyBindUtil (client)

The category, name and mapping lists contained entries. The jump mapping resolved. A missing custom mapping returned null. Calling `isDown` on that missing mapping raised a null error. Check the mapping first.

Checked `getAllKeyCategory`, `getAllKeyName`, `getAllKeyMappings`, `findKeyMappingInAllKeyMapping`, `getKeyMapping`, `isDown`.

The client had an active screen after the debug request.

Checked `openKubeJSDebugScreen`.

### Keys (client)

Enum names resolved to their original key values.

Checked `values`, `valueOf`.

### KLM (client)

The first mixin type yielded a non-null wrapper.

Checked `type`.

### KLUtils (client)

Registry access was available. A level-one riptide call changed player velocity without setting the auto-spin flag.

Checked `getClientRegistryAccess`, `tridentRiptide`.

### KLUtils (server)

Equal names produced equal UUIDs and a different name produced a different UUID. The string and item helpers preserved apple values. The new container had five slots. Server registry access was available and the sample text contained its test function.

Checked `genUUID`, `testString`, `testStack`, `newSimpleContainer`, `getServerRegistryAccess`, `test`.

### KubeJSDynamicRender (client)

A stone ID alone and the same ID with an empty JSON object each produced a renderer.

Checked `of`.

### KubePackages (server)

Created dependency and metadata builders, minimal metadata with version 1.0.0 and an exporter. The package index was available and an unknown package was absent. No files were exported.

Checked `dependencyBuilder`, `metadataBuilder`, `metadataMinimal`, `packageExporter`, `viewAllMetadata`, `isLoaded`, `getMetadata`.

### LocationPredicate (server)

An empty JSON object and the no-argument form both produced predicates.

Checked `create`, `of`.

### LootEntry (server)

An apple entry was constructed from a stack, count, tag, count with tag, chance and JSON. These checks did not roll the loot table.

Checked `of`, `withChance`, `ofJson`.

### LootType (server)

Looking up each loot type by its enum name returned the same value.

Checked `values`, `valueOf`.

### MaterialRecipeBuilder (server)

Both entry points produced material recipe builders.

Checked `create`, `builder`.

### MaterialSmeltingRecipeBuilder (server)

The smelting builder was available. Recipe processing was outside this check.

Checked `builder`.

### MatterState (server)

The uppercase name `SOLID` resolved successfully. The lowercase form `solid` raised an enum error.

Checked `of`.

### MerchantJSUtils (server)

Explicit Java signatures for MerchantOffers and a singleton list opened separate merchant menus. Both offered a book.

Checked `openMerchant`.

### MetalType (server)

The name `METAL` resolved to the iron type.

Checked `of`.

### MJSRenderUtils (client)

The local player had a humanoid model. The callback received the same model once. The four stone lookups and ray trace returned objects, and opaque white converted to -1. Model lookup alone cannot rule out a fallback texture.

Checked `getEntityModel`, `getHumanoidModel`, `getPlayerModel`, `isHumanoidModel`, `runOnHumanoidModel`, `getPlayerRayTrace`, `rgba255ToColor`, `getJsonModel`, `getModel`.

The line, entity ray, stick model and water render calls left the pose stack balanced. This only checks calls and stack state, not the resulting pixels.

Checked `renderLineIn3D`, `renderEntityLineIn3D`, `renderModelLists`, `renderFluidModel`.

### ModGen (server)

The mod information and dependency builders returned objects.

Checked `createModInfo`, `createModDependency`.

Both metadata-based exports and the quick export produced readable JAR archives. The separate pack metadata file used format 15.

Checked `createModInfo`, `fastGenerateMod`, `generateMod`, `generatePackMcmeta`.

### MoreGTMaterialFlags (client)

The registration method returned normally. This check does not establish that calling it twice adds new flags.

Checked `register`.

### MoreJS (server)

A plains lookup succeeded in the test world and the short village search found no structure. The trade filter used `firstItem`, `secondItem` and `outputItem`. A single `first` key produced a script error in the earlier check.

Checked `findBiome`, `findStructure`, `ofTradeFilter`, `ofTradeItem`, `ofWeightedList`, `range`, `weightedList`.

### NativeEvents (server)

Six handlers were added. All three ordinary server tick handlers and all three generic entity capability handlers fired.

Checked `getHandlerCount`, `onEvent`, `onEventTyped`, `onGenericEvent`, `onGenericEventTyped`.

### NbtPathBuilder (server)

The root path builder was available.

Checked `root`.

### openai (server)

A local mock provider returned two model IDs in order. The test used the Custom provider configuration without contacting an external service.

Checked `models`.

### PackGen (server)

Metadata and dependency builders were created in memory.

Checked `createMetaData`, `createDependency`.

The four calls created four distinct content packs with matching IDs.

Checked `fastGenerateContentPack`, `generateContentPack`.

### Perf (server)

The timer returned a nonnegative duration. Its call count increased to one and fell to zero after either reset.

Checked `start`, `end`, `getNanoTime`, `getCallCount`, `log`, `reset`, `resetAll`.

### PmmoHelper (server)

The test player could break stone, interact with a pig and use a stick. Stone requirements and break XP matched the general object queries. The pig and stick queries returned maps. The unenchanted stick had no enchantment requirements.

Checked `canUseBlock`, `canUseEntity`, `canUseItem`, `getBlockRequirements`, `getObjectRequirements`, `getEntityRequirements`, `getItemRequirements`, `getEnchantRequirements`, `getEnchantmentRequirements`, `getBlockXpAwards`, `getObjectXpAwards`, `getEntityXpAwards`, `getItemXpAwards`.

Deny predicates blocked using a stick, breaking a chest and interacting with a pig.

Checked `registerActionPredicate`, `registerBreakPredicate`, `registerEntityPredicate`.

A crafting listener and seven tooltip providers registered without errors. Callback delivery and displayed values were outside this check.

Checked `registerTriggerListener`, `registerBlockRequirementTooltip`, `registerBlockXpTooltip`, `registerEntityRequirementTooltip`, `registerEntityXpTooltip`, `registerItemRequirementTooltip`, `registerItemXpTooltip`, `registerItemBonusTooltip`.

Stone returned a nonnegative cost. Charge regeneration, vein mining, empty-hand salvage and invite removal with the same player returned normally. This does not establish vein yield or a second player’s party state.

Checked `getBlockConsume`, `regenerateVeinCharge`, `applyVeinMining`, `triggerSalvage`, `removePartyInvite`.

Immediately after server-side registration, the stick bonus, bone requirement and flint crafting award maps did not contain the mining key. The direct mining XP control increased the player’s XP. Later application of the registered data remains unverified.

Checked `registerBonusData`, `registerRequirementData`, `registerXpAwardData`, `getObjectModifiers`.

A health modifier was constructed and the registration calls returned normally. The two effect maps and the salvage map were empty. Registration does not establish gameplay effects.

Checked `createMobModifier`, `registerMobModifierData`, `registerVeinData`, `registerDamageXpAwardData`, `registerPositiveEffects`, `registerNegativeEffects`, `registerSalvageData`.

Declining a nonexistent party invite returned false.

Checked `declinePartyInvite`.

### PMMOInternalType (server)

Internal types resolved by ID and enum name.

Checked `values`, `byId`, `valueOf`.

### PMMOPerkSide (server)

Each perk side resolved by its enum name.

Checked `values`, `valueOf`.

### Post (server)

These constructors built JSON without executing actions. The command variants preserved the hide and repeat flags. Damage kept the given bounds and source. Random entries preserved the roll bounds and optional empty weight.

Checked `create`, `delay`, `execute`, `explode`, `hurt`, `place`, `random`.

In this build `Post.explode(true)` produced the text `true` for block interaction and kept fire off. Explicitly selecting `Post['explode(boolean)'](true)` enabled fire and kept the destroy interaction. Selecting the string overload with `none` left fire off.

Checked `explode`.

### PresenceJS (client)

In an isolated client, JSON parsing recovered a number and the empty containers had size zero. The button, image and webhook builders returned objects. After disabling and disconnecting, the connection state and context remained readable. There was no current Discord user or last sent activity. No message was sent.

Checked `json`, `jsonArray`, `jsonObject`, `webhookMessage`, `webhookField`, `webhookEmbed`, `webhooks`, `button`, `image`, `setEnabled`, `disconnect`, `setBaseActivity`, `getBaseActivity`, `clearBaseActivity`, `isEnabled`, `getConnectionMessage`, `getConnectionState`, `getContext`, `getCurrentDiscordUser`, `getLastSentActivity`.

With Discord integration disabled, a refresh request returned and the connection stayed inactive.

Checked `refresh`.

### PufferfishSkills (server)

The first disallow call returned false. After allowing the skill, disallowing it returned true. A forced unlock followed by a repeat used two of three opportunities. The category and general screen calls each opened a client screen. The summary and state lists contained entries. Category reset, global reset and the final category erase check each left the skill locked.

Checked `allowSkillUnlock`, `disallowSkillUnlock`, `eraseCategory`, `forceUnlockSkill`, `getRemainingRepeats`, `getRepeatCount`, `getRepeatLimit`, `getSkillStates`, `getSkillType`, `getSummaries`, `getSummary`, `hasReachedRepeatLimit`, `hasRepeatLimit`, `openCategoryScreen`, `openScreen`, `repeatUnlockSkill`, `resetAll`, `resetCategory`.

### RadialMenus (client)

Adding and removing a global slot changed the count by one and restored it. Menu-specific slot calls and an open request returned normally. No menu display was confirmed.

Checked `addSlot`, `removeSlot`, `removeSlotForMenu`, `open`.

### RepeatableSkills (server)

A locked skill rejected a positive repeat count. Once unlocked, a count of 2 with a limit of 3 left one repeat. Repeating reached the limit and fired the repeat event. Clearing the skill, category or all player repeat data returned the count to zero. The type setter was checked with the existing type.

Checked `setRepeatable`, `setRepeatLimit`, `isRepeatable`, `hasRepeatLimit`, `getRepeatLimit`, `setRepeatCount`, `getRepeatCount`, `getRemainingRepeats`, `hasReachedRepeatLimit`, `repeatUnlock`, `clearRepeatData`, `clearCategoryData`, `clearAllData`, `getSkillType`, `setSkillType`.

### RitualResults (server)

A diamond hoe transmutation result and both tier-upgrade constructors returned objects. This checked construction without completing a ritual.

Checked `ofTransmuteInputResult`, `ofUpgradeTierResult`.

### SanityEquippedSource (server)

The main-hand slot converted to a nonempty slot ID that stayed the same after normalization.

Checked `toSlotId`, `normalizeSlotId`.

### SanityEventType (server)

Every declared event type round-tripped through its ID and name. The invalid ID was rejected.

Checked `values`, `ids`, `isValid`, `fromId`, `coerce`, `valueOf`.

### SanityHelper (server)

Both stick source builders kept the item ID. Looking up their registrations by player and by Overworld ID returned the same definitions. A direct change raised sanity from 50 to 52. Applying the registered item source raised it to 57.

Checked `itemSource`, `equippedSource`, `registerItemSource`, `registerEquippedSource`, `getRegisteredItemSource`, `getRegisteredItemSourceInDimension`, `getRegisteredEquippedSource`, `getRegisteredEquippedSourceInDimension`, `applySanityChange`, `applyRegisteredItemSource`.

The registered stick source, stone mining and root story advancement calls returned with finite sanity. The item source callback fired. The separate trigger listener was not observed.

Checked `triggerItemSource`, `triggerMinedBlock`, `triggerAdvancement`.

### ScriptGoalBuilder (server)

A server script constructed a non-null goal builder.

Checked `create`.

### ScriptObjectiveBuilder (startup)

Two calls in startup scripts produced separate objective builders.

Checked `create`.

### SimpleTCon (server)

A wooden pickaxe had three wood entries and zero levels of the diamond modifier. Its main-hand stack resolved, and player data reached the callback. Selecting `getModifierEntry(slimeknights.tconstruct.library.modifiers.Modifier,int)` returned level 2 for the modifier object. The `getModifierEntry(java.lang.String,int)` form returned level 1 for the ID.

Checked `getLocationKey`, `getModifierId`, `getModifier`, `getModifiersFromGame`, `getModifiersFromTag`, `getModifierEntry`, `newBuilder`, `getToolStack`, `castToolStack`, `getToolInSlot`, `hasMaterialInTool`, `getMaterialsInTool`, `hasModifier`, `getModifierLevel`, `getTinkerData`.

### SkillExperience (server)

In a category with level costs of 10, 20, 30 and 40 XP, adding 4 to 3 and removing 2 left 5 XP. Progress at 4 of 10 was 40. Setting level 2 and calling `levelUp` raised the level to 3.

Checked `setTotalExperience`, `getTotalExperience`, `addExperience`, `getCurrentExperience`, `removeExperience`, `setExperience`, `getProgressToNextLevel`, `getRequiredForLevel`, `getRequiredTotalForLevel`, `setLevel`, `getLevel`, `getRequiredForNextLevel`, `levelUp`.

### SkillHelper (client)

Both spellings exposed a nonempty skill map and mining data. Their client XP and level readings agreed.

Checked `getSkills`, `getSkill`, `getXp`, `getLevel`.

### SKillHelper (client)

Both spellings exposed a nonempty skill map and mining data. Their client XP and level readings agreed.

Checked `getSkills`, `getSkill`, `getXp`, `getLevel`.

### SkillHelper (server)

The server helpers shared mining XP and level changes. Writing 5 XP through the alternate spelling and adding 3 through this one returned 8.

Checked `getLevel`, `getSkill`, `getSkills`, `setLevel`, `setXp`, `addXP`.

### SKillHelper (server)

This spelling also worked on the server. Adding 2 to 10 XP returned 12 through both spellings. Levels changed from 2 to 3.

Checked `getLevel`, `getSkill`, `getSkills`, `getXp`, `setLevel`, `setXp`, `addXP`.

### SkillRewards (server)

A mining refresh followed by a full refresh returned without error. This test did not measure a reward change.

Checked `updateRewards`, `updateAllRewards`.

### StructurePreview (client)

A one-block stone preview activated from both NBT and compressed Base64. The preview stayed active through opacity and rotation changes. The igloo template request returned true. No visual comparison was made.

Checked `show`, `showFromNbt`, `showFromBase64`, `rotate`, `setAlpha`, `setRotation`.

### StructurePreview (server)

Single and list requests for stone returned true with default opacity and with 0.7. Hiding returned normally. This checks the calls only.

Checked `showBlockForPlayer`, `showBlocksForPlayer`, `hideForPlayer`.

Both igloo template requests returned true. Scanning a radius of one around a single diamond block returned one with both opacity settings.

Checked `showForPlayer`, `showScanForPlayer`.

### SwitchMap (server)

The string key and enum value each selected their matching case. Unknown inputs used the supplied fallback.

Checked `caseOf`, `defOf`, `of`, `ofEnum`.

### TaCZJSUtils (client)

The 9mm, FMJ and AK-47 indexes and held gun display resolved. With the in-game input check false, requesting the refit screen left the screen unchanged. Opening it with active input remains unverified.

Checked `getAmmoIndex`, `getAttachmentIndex`, `getGunIndex`, `getGunDisplay`, `openRefitScreen`.

### TFC (server)

Constructed stone and water ingredients, a 500 mB stack and its converted form, and copper and tin alloy parts.

Checked `blockIngredient`, `fluidIngredient`, `fluidStackIngredient`, `alloyPart`.

### TipAnimations (client)

Both normal and hover animation factories registered with and without a parameter map. Rendering was outside this check.

Checked `register`, `registerHover`.

### TipText (client)

Joining hello and world produced helloworld with no separator. Plain and translatable text builders were available.

Checked `of`, `join`, `translatable`.

### TipTriggers (client)

The client accepted a one-page tip list with and without variables.

Checked `enqueue`.

### TipTriggers (server)

The one-page tip and singleton list worked with explicit Java signatures, with and without variables. Direct overload selection for a single tip was ambiguous. The ID and trigger calls returned normally with one tip in the registry. These checks do not confirm display.

Checked `show`, `showById`, `trigger`, `triggerById`.

### TipVars (client)

Four plain, component and supplier variables appeared in a snapshot with their expected text. Clearing the first removed it from the next snapshot.

Checked `register`, `registerComponent`, `registerDynamic`, `registerDynamicComponent`, `snapshot`, `clear`.

### tjs$KeyMappingUtil (client)

On the default jump binding, the name was Space. Both key checks returned false while idle and the modifier check returned true.

Checked `getKeyMappingName`, `isCommonKeyPressed`, `isKeyMappingPressed`, `isModifierPressed`.

### tjs$TooltipUtil (client)

All twelve constructors returned tooltip components. This checks construction only.

Checked `string`, `translate`, `itemTooltip`, `custom`, `multi`, `texture`, `playerHead`.

### TradeItem (server)

An apple stack worked on its own, with a count, with a count range, and with additional tag data on either count form.

Checked `of`.

### TryCatchPipe (server)

Four successful pipelines ran their callbacks and both finalizers. For the two boolean helpers, true selected the success callback and false selected the alternative.

Checked `pipeWithReturnValue`, `pipeWithReturnValueAndFinally`, `pipeWithVoid`, `pipeWithVoidAndFinally`, `tryCatchBBR`, `tryCatchBBV`.

### VillagerUtils (server)

All four trade constructors returned objects. Writing one custom trade to an isolated level-one table and reading it back produced a list of size one.

Checked `createBiomeMapTrade`, `createCustomMapTrade`, `createCustomTrade`, `createStructureMapTrade`, `getAbstractTrades`, `setAbstractTrades`.

### WorldJS (client)

After setting all five overrides, clearing removed the three textures and put the sky and fog colors into clearing or inactive states.

Checked `clearFogColor`, `clearMoonTexture`, `clearRainTexture`, `clearSkyColor`, `clearSunTexture`.
