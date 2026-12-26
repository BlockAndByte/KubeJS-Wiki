---
title: "Set biome climate and grass modifiers"
topic_id: addon.worldjs.set-biome-climate-and-grass-modifiers
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.set-biome-climate-and-grass-modifiers.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_set-biome-climate-and-grass-modifiers.js`. Restart Minecraft.

## Syntax

`temperatureModifier(name)` selects the temperature rule. `grassColorModifier(name)` selects a grass color rule.

## Example

```javascript
// Register a biome with two modifiers.
ServerEvents.registry('worldgen/biome', event => {
	// Assign the frozen temperature rule and swamp grass coloring.
	event.create('kubejs:cold_swamp')
		.temperatureModifier('frozen')
		.grassColorModifier('swamp')
})
```

## What it does

The registered biome stored the frozen temperature rule and the swamp grass modifier. This example does not add the biome to world generation.
