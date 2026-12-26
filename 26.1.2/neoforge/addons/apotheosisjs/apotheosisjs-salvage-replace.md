---
title: Replace salvaging outputs
topic_id: addon.apotheosisjs.apotheosisjs-salvage-replace
kind: guide
addon_id: apotheosisjs
folders:
  - server_scripts
examples:
  - addon.apotheosisjs.apotheosisjs-salvage-replace.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

This example replaces the normal drops from an affixed diamond chestplate. Try it separately from other salvaging scripts.

## Syntax

`event.clearOutputs()`

`event.addOutput(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:diamond', 2)` | Item stack to use. |

Filter `event.input.id` in `ApothEvents.salvageItem`. Call `event.clearOutputs()` before `event.addOutput(stack)` so the two diamonds replace the usual drops. Run only one chestplate salvage example at a time.

## Example

```javascript
// Replace the normal output for a diamond chestplate.
ApothEvents.salvageItem(event => {
	if (event.input.id === 'minecraft:diamond_chestplate') {
		// Remove the original drops first.
		event.clearOutputs()
		// Give two diamonds instead.
		// Item, count.
		event.addOutput(Item.of('minecraft:diamond', 2))
	}
})
```

## What it does

The table consumed the chestplate and produced only two diamonds. Calling `clearOutputs()` before adding the diamonds removed the normal drops.
