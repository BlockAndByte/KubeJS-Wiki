---
title: Read an apple’s saturation
topic_id: core.server.entity-consume-saturation
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-consume-saturation.example
section: Server scripts
related:
  - core.server.entity-consume-rabbit-stew
  - core.server.entity-consume-nutrition
  - core.server.entity-consume-goldfull
  - core.server.entity-consume-plainfull
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.of(value).get(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:apple'` | Item ID or stack used to create the stack. |
| `key` | `'minecraft:food'` | Selects the entry to read. |

`food.saturation()`

Read `stack.get('minecraft:food')` first. Call `saturation()` for the configured saturation points.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const food = Item.of('minecraft:apple').get('minecraft:food')
	console.info('entity-consume-saturation ' + food.saturation())
})
```

## What it does

The food component reports a saturation value of about 2.4. The server log prints the full floating-point value.
