---
title: "Change range extender blocks"
topic_id: addon.kubejs-enderio.change-range-extender-blocks
kind: guide
addon_id: kubejs-enderio
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-enderio.change-range-extender-blocks.example1
---

Requires [KubeJS Ender IO 1.21.1-0.14.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/kubejs-enderio_change-range-extender-blocks.js`. Restart Minecraft.

## Syntax

`event.add(block, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `block` | `'minecraft:iron_block'` | Block to use. |
| `amount` | `4` | Range assigned to the selected extender block. |

`event.remove(block)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `block` | `'minecraft:gold_block'` | Block to use. |

`add(block, amount)` associates the block with a range increase. `remove(block)` clears its entry.

## Example

```javascript
// Change which blocks extend the range.
EnderIOEvents.rangeExtenders(event => {
	// Give the iron block a range increase of four.
	event.add('minecraft:iron_block', 4)
	// Remove the gold block from the range extender map.
	event.remove('minecraft:gold_block')
})
```

## What it does

The loaded map contained the iron block with a value of four and no entry for the gold block.
