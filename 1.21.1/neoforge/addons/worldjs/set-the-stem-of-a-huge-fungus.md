---
title: "Set the stem of a huge fungus"
topic_id: addon.worldjs.set-the-stem-of-a-huge-fungus
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.set-the-stem-of-a-huge-fungus.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_set-the-stem-of-a-huge-fungus.js`. Restart Minecraft.

## Syntax

`event.json(path, definition)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `'kubejs:worldgen/configured_feature/sample_huge_fungus'` | Location of the resource or file. |
| `definition` | <details class="argument-value"><summary>View object</summary><code>{&#10;  type: 'minecraft:huge_fungus',&#10;  config: {&#10;    valid_base_block: { Name: 'minecraft:crimson_nylium' },&#10;    stem_state: { Name: 'minecraft:crimson_stem' },&#10;    hat_state: { Name: 'minecraft:nether_wart_block' },&#10;    decor_state: { Name: 'minecraft:shroomlight' },&#10;    replaceable_blocks: { type: 'minecraft:matching_blocks', blocks: 'minecraft:air' },&#10;    planted: true&#10;  }&#10;}</code></details> | Data written to this resource. |

`event.json(path, definition)` writes a data resource. The `stem_state` block state sets the stem.

## Example

```javascript
// Write the configured feature after mod data loads.
ServerEvents.generateData('after_mods', event => {
	// Supply the resource path and the complete huge fungus configuration.
	event.json('kubejs:worldgen/configured_feature/sample_huge_fungus', {
		type: 'minecraft:huge_fungus',
		config: {
			valid_base_block: { Name: 'minecraft:crimson_nylium' },
			stem_state: { Name: 'minecraft:crimson_stem' },
			hat_state: { Name: 'minecraft:nether_wart_block' },
			decor_state: { Name: 'minecraft:shroomlight' },
			replaceable_blocks: { type: 'minecraft:matching_blocks', blocks: 'minecraft:air' },
			planted: true
		}
	})
})
```

## What it does

The generated configuration contained the crimson stem, crimson nylium base, nether wart block cap and shroomlight decoration. This only registers the configuration.

## Issues

> The WorldJS `stemState` setter returned the builder but left the required stem unset. Direct assignment also failed. The example uses KubeJS data generation instead.
