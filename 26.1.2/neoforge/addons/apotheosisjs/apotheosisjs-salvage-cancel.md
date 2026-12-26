---
title: Prevent salvaging a diamond chestplate
topic_id: addon.apotheosisjs.apotheosisjs-salvage-cancel
kind: guide
addon_id: apotheosisjs
folders:
  - server_scripts
examples:
  - addon.apotheosisjs.apotheosisjs-salvage-cancel.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Place an affixed diamond chestplate in an Apotheosis salvaging table and press the salvage button.

## Syntax

`event.cancel()`

Filter `event.input.id` in `ApothEvents.salvageItem`. Call `event.cancel()` to prevent the selected item from being salvaged. Run only one chestplate salvage example at a time.

## Example

```javascript
// Protect diamond chestplates from salvaging.
ApothEvents.salvageItem(event => {
	if (event.input.id === 'minecraft:diamond_chestplate') {
		// Leave this chestplate in its input slot.
		event.cancel()
	}
})
```

## What it does

The chestplate stayed in the input slot and the table produced no output.
