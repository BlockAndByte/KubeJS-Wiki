---
title: "List StageCause options"
topic_id: addon.progressivestages.list-stagecause-options
kind: guide
addon_id: progressivestages
section: Addons
folders:
  - server_scripts
examples:
  - addon.progressivestages.list-stagecause-options.example1
---

Requires [ProgressiveStages 3.2.0](overview.md).

Save this in `kubejs/server_scripts/progressivestages_list-stagecause-options.js`. Restart Minecraft.

## Syntax

`values()` lists available constants. `valueOf(name)` looks up a constant by its exact name.

## Example

```javascript
// Read the first declared option after the server loads.
ServerEvents.loaded(event => {
	// Load the enum class supplied by the mod.
	const Options = Java.loadClass('com.enviouse.progressivestages.common.api.StageCause')
	// Read the name of the first constant.
	const name = Options.values()[0].name()
	console.info('First option: ' + Options.valueOf(name).name())
})
```

## What it does

The first option was `COMMAND`. The declared options in this build were `COMMAND`, `ADVANCEMENT`, `ITEM_PICKUP`, `INVENTORY_CHECK`, `QUEST_REWARD`, `DIMENSION_ENTRY`, `BOSS_KILL`, `MULTI_TRIGGER`, `TRIGGER`, `PURCHASE`, `REGRESSION`, `TEAM_SYNC`, `AUTO`, `STARTING_STAGE`, `API`, `PERMISSION`, `SCRIPT`, `GROUP_POLICY`, `STRUCTURE_ENTER`, `STRUCTURE_LEAVE`, `STRUCTURE_COMPLETE`, `UNKNOWN`.
