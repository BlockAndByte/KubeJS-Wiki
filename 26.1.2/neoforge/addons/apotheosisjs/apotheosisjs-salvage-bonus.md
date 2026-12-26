---
title: Add a bonus to salvaging
topic_id: addon.apotheosisjs.apotheosisjs-salvage-bonus
kind: guide
addon_id: apotheosisjs
folders:
  - server_scripts
examples:
  - addon.apotheosisjs.apotheosisjs-salvage-bonus.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Salvage an affixed diamond chestplate at an Apotheosis salvaging table.

## Syntax

`event.addOutput(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:stick', 2)` | Item stack to use. |

Filter `event.input.id` in `ApothEvents.salvageItem`. Use `event.addOutput(stack)` to keep the usual drops and add two sticks. Run only one chestplate salvage example at a time.

## Example

```javascript
// Keep the normal outputs and add a bonus for diamond chestplates.
ApothEvents.salvageItem(event => {
	if (event.input.id === 'minecraft:diamond_chestplate') {
		// Add two sticks to the table output.
		// Item, count.
		event.addOutput(Item.of('minecraft:stick', 2))
	}
})
```

## What it does

The salvaging table consumed the chestplate and produced two sticks alongside the normal output.
