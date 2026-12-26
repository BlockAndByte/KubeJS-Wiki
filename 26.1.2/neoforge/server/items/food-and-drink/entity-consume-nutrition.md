---
title: Read an apple’s nutrition
topic_id: core.server.entity-consume-nutrition
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-consume-nutrition.example
section: Server scripts
related:
  - core.server.entity-consume-mushroom-stew
  - core.server.entity-consume-rabbit-stew
  - core.server.entity-consume-saturation
  - core.server.entity-consume-goldfull
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.of(value).get(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:apple'` | Item ID or stack used to create the stack. |
| `key` | `'minecraft:food'` | Selects the entry to read. |

`food.nutrition()`

Read `stack.get('minecraft:food')` first. Call `nutrition()` for the hunger value.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const food = Item.of('minecraft:apple').get('minecraft:food')
	console.info('entity-consume-nutrition ' + food.nutrition())
})
```

## What it does

The apple’s `minecraft:food` component reports a nutrition value of `4`.
