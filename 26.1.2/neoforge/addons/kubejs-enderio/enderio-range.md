---
title: Set an Ender IO range extender
topic_id: addon.kubejs-enderio.enderio-range
kind: guide
addon_id: kubejs-enderio
folders:
  - server_scripts
examples:
  - addon.kubejs-enderio.enderio-range.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Assign a range value to a vanilla block.

## Syntax

`event.add(block, range)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `block` | `'minecraft:copper_block'` | Block to use. |
| `range` | `19` | Range assigned to the specified extender block. |

`event.add(block, range)` Set the range value for the specified block in the extender data.

## Example

```javascript
// Edit range extenders when server data loads.
EnderIOEvents.rangeExtenders(event => {
	// Set the value for a copper block.
	// Block, range.
	event.add('minecraft:copper_block', 19)
	console.info('Updated copper range')
})
```

## What it does

The range extender data map stored 19 for a copper block. This check reads the value directly. It does not measure a machine’s reach.
