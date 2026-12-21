---
title: Check whether an item exists
topic_id: core.server.stack-exists
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-exists.example
section: Server scripts
related:
  - core.server.stack-like
  - core.server.stack-arrays
  - core.server.stack-find-string
  - core.server.stack-styled-lore
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Item.exists(id)`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:diamond_hoe'
	console.info(
		'exists ' +
			Item.exists(id) +
			' ' +
			Item.exists('minecraft:missing_example') +
			' ' +
			Item.getId(Item.getItem(id)) +
			' ' +
			Item.isItem(Item.of(id)) +
			' ' +
			Item.isItem(id)
	)
})
```

## What it does

The hoe existed and the missing ID did not. `isItem` returned true for a stack and false for the ID string.
