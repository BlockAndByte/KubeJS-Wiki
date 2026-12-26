---
title: Check an unknown item name
topic_id: core.server.stack-lookup
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-lookup.example
section: Server scripts
related:
  - core.server.stack-lore
  - core.server.stack-enchant
  - core.server.stack-like
  - core.server.stack-arrays
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Item.findItem(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:missing_example'` | Item identifier to resolve. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('stack-lookup ' + Item.findItem('minecraft:missing_example').success)
})
```

## What it does

Checks whether a lookup succeeded before trying to unwrap it. The missing ID returns `false`.
