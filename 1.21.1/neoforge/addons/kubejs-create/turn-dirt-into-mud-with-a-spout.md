---
title: "Turn dirt into mud with a spout"
topic_id: addon.kubejs-create.turn-dirt-into-mud-with-a-spout
kind: guide
addon_id: kubejs-create
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-create.turn-dirt-into-mud-with-a-spout.example1
---

Requires [KubeJS Create 2101.3.1-build.18](overview.md).

Save this in `kubejs/startup_scripts/kubejs-create_turn-dirt-into-mud-with-a-spout.js`. Restart Minecraft.

## Syntax

`event.add(id, block, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:wet_dirt'` | Identifies the entry. |
| `block` | `'minecraft:dirt'` | Block to use. |
| `callback` | `(block, fluid, simulate) => { … }` | Configures the entry being added. |

`add(id, block, callback)` registers a handler. The callback returns the millibuckets required and changes the block only when `simulate` is false.

## Example

```javascript
// Turn dirt into mud under a Create spout.
CreateEvents.spoutHandler(event => {
	// Supply the handler ID, target block and callback for the block, fluid and simulation flag.
	event.add('kubejs:wet_dirt', 'minecraft:dirt', (block, fluid, simulate) => {
		if (fluid.id != 'minecraft:water' || fluid.amount < 250) return 0
		if (!simulate) block.set('minecraft:mud')
		return 250
	})
})
```

## What it does

Create’s handler rejected lava and too little water. Simulating a fill left dirt in place. Applying the fill turned dirt into mud and reported 250 mB. A fresh lookup found no handler for the mud. Reusing the old handler still returned 250, so look up the handler again after a block change.
