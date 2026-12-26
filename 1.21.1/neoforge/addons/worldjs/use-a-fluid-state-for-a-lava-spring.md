---
title: "Use a fluid state for a lava spring"
topic_id: addon.worldjs.use-a-fluid-state-for-a-lava-spring
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.use-a-fluid-state-for-a-lava-spring.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_use-a-fluid-state-for-a-lava-spring.js`. Restart Minecraft.

## Syntax

`event.create(id, type).rawFluidState(state).holeCount(count).rockCount(count).requiresBlockBelow(enabled).validBlocks(validBlocks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:lava_vent'` | Registry name for the new entry. |
| `type` | `'minecraft:spring'` | Selects the builder type. |
| `state` | `lava` | Fluid state supplied directly to the generator. |
| `holeCount.count` | `1` | Number of entries or units. |
| `rockCount.count` | `4` | Number of entries or units. |
| `enabled` | `true` | Requires a supporting block under the spring when enabled. |
| `validBlocks` | `['minecraft:basalt']` | Blocks accepted by this rule. |

`rawFluidState(state)` takes the fluid state itself. Read it from a block state with `fluidState`.

## Example

```javascript
// Configure a spring using a fluid state directly.
ServerEvents.registry('worldgen/configured_feature', event => {
	// Read the fluid state from the vanilla lava block.
	const lava = Blocks.LAVA.defaultBlockState().fluidState
	// Supply the feature ID and spring type.
	event.create('kubejs:lava_vent', 'minecraft:spring')
		.rawFluidState(lava)
		.holeCount(1)
		.rockCount(4)
		.requiresBlockBelow(true)
		.validBlocks(['minecraft:basalt'])
})
```

## What it does

The stored spring used lava and required a block below it. No lava was placed in the world.
