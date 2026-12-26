---
title: "Define a debug world preset"
topic_id: addon.worldjs.define-a-debug-world-preset
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.define-a-debug-world-preset.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_define-a-debug-world-preset.js`. Restart Minecraft.

## Syntax

`withDimension(id, type, generator, callback)` selects a debug generator for the Overworld.

## Example

```javascript
// Define a debug preset for a new world.
ServerEvents.registry('worldgen/world_preset', event => {
	event.create('kubejs:sample_preset').addToHiddenPresetList()
		// Supply the dimension ID, dimension type, generator and settings callback.
		.withDimension('minecraft:overworld', 'minecraft:overworld', 'minecraft:debug', debug => {
			debug.biome('minecraft:plains')
		})
})
```

## What it does

The saved registry entry used the debug generator and Overworld dimension type. The check did not open the preset or inspect biome placement.
