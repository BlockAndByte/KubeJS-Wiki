---
title: Read the always-edible flag on a golden apple
topic_id: core.server.entity-consume-goldfull
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-consume-goldfull.example
section: Server scripts
related:
  - core.server.entity-consume-nutrition
  - core.server.entity-consume-saturation
  - core.server.entity-consume-plainfull
  - core.server.entity-consume-ordinary
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.of(value).get(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:golden_apple'` | Item ID or stack used to create the stack. |
| `key` | `'minecraft:food'` | Selects the entry to read. |

`food.canAlwaysEat()`

Read `stack.get('minecraft:food')` first. Call `canAlwaysEat()` to check whether eating is allowed at full hunger.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const food = Item.of('minecraft:golden_apple').get('minecraft:food')
	console.info('entity-consume-goldfull ' + food.canAlwaysEat())
})
```

## What it does

The golden apple’s food component returns `true` from `canAlwaysEat()`.
