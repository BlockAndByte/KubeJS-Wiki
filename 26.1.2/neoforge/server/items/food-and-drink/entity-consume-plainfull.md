---
title: Read the always-edible flag on an apple
topic_id: core.server.entity-consume-plainfull
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-consume-plainfull.example
section: Server scripts
related:
  - core.server.entity-consume-saturation
  - core.server.entity-consume-goldfull
  - core.server.entity-consume-ordinary
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.of(value).get(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:apple'` | Item ID or stack used to create the stack. |
| `key` | `'minecraft:food'` | Selects the entry to read. |

`food.canAlwaysEat()`

Read `stack.get('minecraft:food')` first. Call `canAlwaysEat()` to check whether eating is allowed at full hunger.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const food = Item.of('minecraft:apple').get('minecraft:food')
	console.info('entity-consume-plainfull ' + food.canAlwaysEat())
})
```

## What it does

An apple’s food component returns `false` from `canAlwaysEat()`.
