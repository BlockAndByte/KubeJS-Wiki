---
title: Inspect default harvest speed
topic_id: core.server.stack-speed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-speed.example
section: Server scripts
related:
  - core.server.stack-hide-additional
  - core.server.stack-dye-tooltip
  - core.server.stack-block
  - core.server.stack-find
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`hoe.typeData.size()`

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const hoe = Item.of('minecraft:diamond_hoe')
	console.info('speed ' + hoe.harvestSpeed + ' ' + hoe.typeData.size())
})
```

## What it does

Without a target block the hoe returned a speed of one. Its type data map was empty.
