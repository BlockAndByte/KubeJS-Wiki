---
title: Check two lore arrays
topic_id: core.server.stack-arrays
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-arrays.example
section: Server scripts
related:
  - core.server.stack-lookup
  - core.server.stack-like
  - core.server.stack-exists
  - core.server.stack-find-string
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`.withLore(firstArray, secondArray)` was checked by serializing the resulting stack. For two visible lines in the saved data, pass both strings in one array.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Lines, styled lines.
	const hoe = Item.of('minecraft:diamond_hoe').withLore(['Plain'], ['Styled'])
	console.info('styled ' + hoe.toItemString())
})
```

## What it does

Only `Plain` appeared in the serialized lore. Use [one array](stack-lore.md) to keep both lines.
