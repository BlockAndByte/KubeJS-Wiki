---
title: Check possible item stack values
topic_id: core.server.stack-like
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-like.example
section: Server scripts
related:
  - core.server.stack-enchant
  - core.server.stack-lookup
  - core.server.stack-arrays
  - core.server.stack-exists
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Item.isItemStackLike(v)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `v` | `v` | Candidate to check for compatibility with an item stack. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:diamond')
	console.info(
		'stack-like ' +
			[stack, 'minecraft:diamond', 3, null].map(v => Item.isItemStackLike(v)).join(', ')
	)
})
```

## What it does

Returns `true` for the constructed item stack and `false` for a string ID, a number and `null`.
