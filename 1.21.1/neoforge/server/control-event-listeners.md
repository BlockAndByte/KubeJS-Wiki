---
title: "Stop an event listener"
topic_id: core.server.control-event-listeners
kind: reference
folders:
  - server_scripts
---

Stopping a listener and canceling a game action are separate decisions. In the command, food and spawn checks, all three methods stopped the current listener and skipped the next one. The table compares what happened to a command and a hit.

| Call | Command added a tag | Hit dealt damage |
| --- | --- | --- |
| `event.cancel()` | No | No |
| `event.success()` | Yes | Yes |
| `event.exit()` | Yes | Yes |
| No interruption | Yes | Yes |

Passing `true` to each method produced the same results in these checks. Only use these methods on events that accept a result.

## Events that reject a result

Use `return` if you just want to leave your callback. On the events below, `cancel`, `success` and `exit` stopped the current callback and logged an error. The next listener still ran. Passing `true` produced the same outcome as calling each method without arguments.

| Event group | Events checked |
| --- | --- |
| `BlockEvents` | `blockEntityTick`, `detectorPowered`, `modification`, `stoppedFalling` |
| `ClientEvents` | `blockEntityRendererRegistry`, `entityRendererRegistry`, `generateAssets`, `lang`, `loggedIn`, `menuScreenRegistry`, `particleProviderRegistry` |
| `EntityEvents` | `afterHurt` |
| `ItemEvents` | `crafted`, `destroyed`, `dynamicTooltips`, `modelProperties`, `modification`, `modifyTooltips`, `smelted`, `toolTierRegistry` |
| `KeyBindEvents` | `registry` |
| `LevelEvents` | `tick` |
| `PlayerEvents` | `cloned`, `inventoryChanged`, `inventoryOpened`, `loggedIn`, `respawned` |
| `RecipeViewerEvents` | `addEntries`, `addInformation`, `groupEntries`, `registerSubtypes`, `removeCategories`, `removeEntries`, `removeRecipes` |
| `ServerEvents` | `afterRecipes`, `commandRegistry`, `compostableRecipes`, `generateData`, `recipeMappingRegistry`, `recipeSchemaRegistry`, `recipes`, `registry`, `specialRecipeSerializers`, `tags` |
| `StartupEvents` | `modifyCreativeTab`, `registry` |
