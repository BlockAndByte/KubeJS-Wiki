---
title: Create a stack of two items
topic_id: core.server.stack-amount
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-amount.example
section: Server scripts
related:
  - core.server.stack-sized
  - core.server.stack-dye
  - core.server.stack-types
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.of(id, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:stick'` | Identifier of the item. |
| `count` | `2` | Number of items in the new stack. |

`sticks.getCount()`

`Item.of(id, count)` creates the stack. `getCount()` reads the quantity.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item, count.
	const sticks = Item.of('minecraft:stick', 2)
	console.info('amount ' + sticks.id + ' ' + sticks.getCount())
})
```

## What it does

Prints the stick ID and a count of two.
