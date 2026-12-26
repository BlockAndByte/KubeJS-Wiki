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

`event.create(id).addToHiddenPresetList().withDimension(id, type, generator, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:sample_preset'` | Registry name for the new entry. |
| `withDimension.id` | `'minecraft:overworld'` | Identifies the entry. |
| `type` | `'minecraft:overworld'` | Dimension type that supplies the world’s settings. |
| `generator` | `'minecraft:debug'` | World generator used for this dimension. |
| `callback` | `debug => { … }` | Configures the generator for the new dimension. |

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
