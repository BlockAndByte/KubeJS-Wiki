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
