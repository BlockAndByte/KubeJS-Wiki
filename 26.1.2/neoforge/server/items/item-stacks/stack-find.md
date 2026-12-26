---
title: Look up an item by name
topic_id: core.server.stack-find
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-find.example
section: Server scripts
related:
  - core.server.stack-speed
  - core.server.stack-block
  - core.server.stack-name
  - core.server.stack-glint
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.findItem(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:diamond_hoe'` | Item identifier to resolve. |

`Item.findItem(id).orThrow` unwraps a successful lookup. Call `.value()` on the returned holder for the item.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'stack-find ' + Item.findItem('minecraft:diamond_hoe').orThrow.value().toString()
	)
})
```

## What it does

Resolves a known ID. `.orThrow` unwraps the result, and `value()` returns the item held by the registry entry.
