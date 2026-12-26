---
title: "Allow a sapling on sand"
topic_id: addon.kubejs-tfc.allow-a-sapling-on-sand
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.allow-a-sapling-on-sand.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_allow-a-sapling-on-sand.js`. Restart Minecraft.

## Syntax

`sapling.placeableOnSand()`

`sapling.tree(feature)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `feature` | `'minecraft:oak'` | Configured feature used to generate the tree. |

`placeableOnSand()` changes the ground check. `tree(feature)` selects a configured tree feature.

## Example

```javascript
// Allow an oak sapling to grow on sand.
StartupEvents.registry('block', event => {
	// Supply the block ID and TFC sapling builder.
	const sapling = event.create('kubejs:sand_oak', 'tfc:sapling')
	sapling.tree('minecraft:oak')
	sapling.growthDays(5)
	sapling.placeableOnSand()
})
```

## What it does

The sand oak passed the survival check above sand. A second sapling without the option failed on the same block. The test did not wait for a tree to grow.
