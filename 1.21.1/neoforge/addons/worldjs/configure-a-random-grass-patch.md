---
title: "Configure a random grass patch"
topic_id: addon.worldjs.configure-a-random-grass-patch
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.configure-a-random-grass-patch.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_configure-a-random-grass-patch.js`. Restart Minecraft.

## Syntax

`event.create(id, type).tries(count).spread(horizontal, vertical).feature(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:sample_random_patch'` | Registry name for the new entry. |
| `type` | `'random_patch'` | Selects the builder type. |
| `count` | `20` | Maximum number of placement attempts. |
| `horizontal` | `3` | Horizontal distance over which positions are scattered. |
| `vertical` | `1` | Vertical distance over which positions are scattered. |
| `feature.id` | `'minecraft:patch_grass_plain'` | Identifies the entry. |

`tries(count)` controls the number of attempts. `spread(horizontal, vertical)` sets the two spreads. `feature(id)` references a placed feature.

## Example

```javascript
// Configure a patch that uses the existing plains grass placement.
ServerEvents.registry('worldgen/configured_feature', event => {
	// Set a new registry ID and the random patch builder.
	event.create('kubejs:sample_random_patch', 'random_patch')
		.tries(20)
		// Supply the horizontal spread and vertical spread in blocks.
		.spread(3, 1)
		.feature('minecraft:patch_grass_plain')
})
```

## What it does

The random patch stored 20 attempts with a horizontal spread of three blocks and a vertical spread of one. The check reads back the registered configuration. Placing it in a biome is a separate step.
