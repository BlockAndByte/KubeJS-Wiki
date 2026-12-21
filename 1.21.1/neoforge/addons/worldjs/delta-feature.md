---
title: "Register a lava delta feature"
topic_id: addon.worldjs.delta-feature
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.delta-feature.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_delta-feature.js`. Restart Minecraft.

## Syntax

`create(id, type)` names the feature and chooses the delta builder. `size` and `rimSize` accept integer providers. `contents` and `rim` set block states.

## Example

```javascript
// Register a configured feature and supply its builder callback.
ServerEvents.registry('worldgen/configured_feature', event => {
	// Give the feature an ID and use the delta feature type.
	event.create('kubejs:lava_pool', 'delta_feature')
		.size(5)
		.rimSize(1)
		.rim('minecraft:calcite')
		.contents('minecraft:lava')
})
```

## What it does

The configured feature registry contained lava and a calcite rim with size settings of 5 and 1. Placing the feature in a biome requires a separate placement rule.
