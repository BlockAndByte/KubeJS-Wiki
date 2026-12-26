---
title: Shorten a Minecraft identifier
topic_id: core.server.util-id-reduce
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-id-reduce.example
section: Server scripts
related:
  - core.server.util-uuid
  - core.server.util-id-short
  - core.server.util-id-valid
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`ID.reduce(reduce)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `reduce` | `'minecraft:diamond_hoe'` | Identifier to shorten by removing the default minecraft namespace. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'util-id-reduce ' +
			(ID.reduce('minecraft:diamond_hoe') + ' / ' + ID.reduce('kubejs:garden'))
	)
})
```

## What it does

Shortens `minecraft:diamond_hoe` to `diamond_hoe` and retains `kubejs:garden`.
