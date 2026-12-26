---
title: Set item damage
topic_id: core.server.stack-damage
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-damage.example
section: Server scripts
related:
  - core.server.stack-entity-data
  - core.server.stack-rocket
  - core.server.stack-set-lore
  - core.server.stack-rarity
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.of(id, components)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:diamond_hoe'` | Identifier of the item. |
| `components` | `{ 'minecraft:damage': 7 }` | Components to add to the new stack. |

Pass `minecraft:damage` in the component object supplied to `Item.of(id, components)`. The value is damage already taken.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const hoe = Item.of('minecraft:diamond_hoe', { 'minecraft:damage': 7 })
	console.info('damage ' + hoe.toItemString())
})
```

## What it does

The resulting hoe had seven damage points.
