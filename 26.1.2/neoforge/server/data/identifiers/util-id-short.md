---
title: Shorten a KubeJS identifier
topic_id: core.server.util-id-short
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-id-short.example
section: Server scripts
related:
  - core.server.util-id-path
  - core.server.util-uuid
  - core.server.util-id-reduce
  - core.server.util-id-valid
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`ID.reduceKjs(reduceKjs)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `reduceKjs` | `'kubejs:garden'` | Identifier to shorten by removing the kubejs namespace. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'util-id-short ' +
			(ID.reduceKjs('kubejs:garden') + ' / ' + ID.reduceKjs('minecraft:diamond_hoe'))
	)
})
```

## What it does

Shortens `kubejs:garden` to `garden` and retains `minecraft:diamond_hoe`.
