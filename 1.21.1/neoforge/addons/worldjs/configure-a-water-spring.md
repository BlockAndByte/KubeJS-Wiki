---
title: "Configure a water spring"
topic_id: addon.worldjs.configure-a-water-spring
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.configure-a-water-spring.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_configure-a-water-spring.js`. Restart Minecraft.

## Syntax

`event.create(id, type).fluidState(state).holeCount(count).rockCount(count).requiresBlockBelow(enabled).validBlocks(validBlocks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:sample_spring'` | Registry name for the new entry. |
| `type` | `'spring'` | Selects the builder type. |
| `state` | `'minecraft:water'` | Fluid state used in the generated terrain. |
| `holeCount.count` | `1` | Number of entries or units. |
| `rockCount.count` | `4` | Number of entries or units. |
| `enabled` | `true` | Requires a supporting block under the spring when enabled. |
| `validBlocks` | `['minecraft:stone']` | Blocks accepted by this rule. |

`fluidState(state)` reads the fluid from a block state. `rockCount(count)` and `holeCount(count)` set the surrounding block requirements.

## Example

```javascript
// Configure a water spring surrounded by stone.
ServerEvents.registry('worldgen/configured_feature', event => {
	// Supply the feature ID and the spring builder.
	event.create('kubejs:sample_spring', 'spring')
		.fluidState('minecraft:water')
		.holeCount(1)
		.rockCount(4)
		.requiresBlockBelow(true)
		.validBlocks(['minecraft:stone'])
})
```

## What it does

The registered water spring requires a block below, four rock neighbors and one opening. The check reads back the registered configuration. Placing it in a biome is a separate step.
