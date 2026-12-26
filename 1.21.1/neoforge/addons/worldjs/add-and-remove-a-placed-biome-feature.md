---
title: "Add and remove a placed biome feature"
topic_id: addon.worldjs.add-and-remove-a-placed-biome-feature
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.add-and-remove-a-placed-biome-feature.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_add-and-remove-a-placed-biome-feature.js`. Restart Minecraft.

## Syntax

`features(ids)` selects placed features. `step(name)` sets one generation step for additions and `steps(names)` selects steps for removal.

## Example

```javascript
// Add birch trees to deserts and plains.
ServerEvents.registry('neoforge:biome_modifier', event => {
	// Supply the modifier ID and feature addition type.
	event.create('kubejs:extra_birch', 'kubejs:add_features')
		.biomes(['minecraft:desert', 'minecraft:plains'])
		.features(['minecraft:trees_birch'])
		.step('vegetal_decoration')
	// Supply a different ID and remove the feature only from plains.
	event.create('kubejs:no_plains_birch', 'kubejs:remove_features')
		.biomes(['minecraft:plains'])
		.features(['minecraft:trees_birch'])
		.steps(['vegetal_decoration'])
})
```

## What it does

The desert vegetation list contained the birch feature. Plains and badlands did not. This checks generation settings and does not guarantee a tree at any specific position.
