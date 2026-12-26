---
title: "Choose the placed state of a chisel mode"
topic_id: addon.kubejs-tfc.choose-the-placed-state-of-a-chisel-mode
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.choose-the-placed-state-of-a-chisel-mode.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_choose-the-placed-state-of-a-chisel-mode.js`. Restart Minecraft.

## Syntax

`mode.chiselBehavior(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `(original, output, player, hit) => { … }` | Defines how the chisel changes this block. |

`chiselBehavior(callback)` returns the block state to place. The second callback argument is the chiseled state.

## Example

```javascript
// Use the recipe output as the placed block state.
StartupEvents.registry('tfc:chisel_mode', event => {
	// Register a new chisel mode.
	const mode = event.create('kubejs:plain_cut')
	mode.priority(12)
	// Supply the texture, X, Y, width and height for the recipe icon.
	mode.recipeIcon('minecraft:block/stone', 0, 0, 16, 16)
	// Supply the hotbar texture and its X and Y offsets.
	mode.hotbarIcon('minecraft:block/stone', 0, 0)
	// Receive the original state, recipe output, player and hit result.
	mode.chiselBehavior((original, output, player, hit) => output)
})
```

## What it does

When supplied stone and stone bricks, the registered mode returned stone bricks. Both icon callbacks received the configured texture and offsets. No chisel recipe was added.
