---
title: Set count and components together
topic_id: core.server.stack-components
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-components.example
section: Server scripts
related:
  - core.server.stack-reset-components
  - core.server.guide-parts-stack
  - core.server.stack-model-boolean
  - core.server.stack-model-color
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`hoe.toItemString()`

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item, count, components.
	const hoe = Item.of('minecraft:diamond_hoe', 1, { 'minecraft:damage': 8 })
	console.info('damage_count ' + hoe.toItemString())
})
```

## What it does

The second argument sets the count to one. The third applies eight damage points.
