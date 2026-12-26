---
title: "Create a generic loot table"
topic_id: core.server.generate-a-loot-table
kind: guide
folders:
  - server_scripts
examples:
  - core.server.generate-a-loot-table.example1
---

Save this in `kubejs/server_scripts/generate-a-loot-table.js`. Start the server.

## Syntax

`ServerEvents.genericLootTables(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.genericLootTables` fires. |

`one(one)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `one` | `'minecraft:diamond_hoe'` | Item to place in the single-entry loot pool. |

`event.addGeneric('kubejs:general', one('minecraft:diamond_hoe'))` Pass the table ID and a pool callback that adds one diamond hoe.

## Example

```javascript
function one(item) {
	return loot => loot.addPool(pool => pool.addItem(item))
}
// Pass the table ID and a pool callback that adds one diamond hoe.
ServerEvents.genericLootTables(event => event.addGeneric('kubejs:general', one('minecraft:diamond_hoe')))
```

## What it does

The table `kubejs:general` yielded one diamond hoe when rolled into a chest.
