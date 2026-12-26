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
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.of(value).withLore(firstArray, secondArray)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:diamond_hoe'` | Item ID or stack used to create the stack. |
| `firstArray` | `['Plain']` | Base lines of lore. Only this list appeared in the serialized component. |
| `secondArray` | `['Styled']` | Styled lines supplied separately. They did not append to the first list in this check. |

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
