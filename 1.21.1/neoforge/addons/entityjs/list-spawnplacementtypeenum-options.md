---
title: "List SpawnPlacementTypeEnum options"
topic_id: addon.entityjs.list-spawnplacementtypeenum-options
kind: guide
addon_id: entityjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.entityjs.list-spawnplacementtypeenum-options.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/server_scripts/entityjs_list-spawnplacementtypeenum-options.js`. Restart Minecraft.

## Syntax

`values()` lists available constants. `valueOf(name)` looks up a constant by its exact name.

## Example

```javascript
// Read the first declared option after the server loads.
ServerEvents.loaded(event => {
	// Load the enum class supplied by the mod.
	const Options = Java.loadClass('net.liopyu.entityjs.util.EntityJSHelperClass$SpawnPlacementTypeEnum')
	// Read the name of the first constant.
	const name = Options.values()[0].name()
	console.info('First option: ' + Options.valueOf(name).name())
})
```

## What it does

The first option was `NO_RESTRICTIONS`. The declared options in this build were `NO_RESTRICTIONS`, `IN_WATER`, `IN_LAVA`, `ON_GROUND`.
