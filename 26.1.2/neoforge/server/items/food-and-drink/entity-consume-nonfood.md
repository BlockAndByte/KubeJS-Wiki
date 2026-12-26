---
title: Check for a missing food component
topic_id: core.server.entity-consume-nonfood
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-consume-nonfood.example
section: Server scripts
related:
  - core.server.entity-consume-beetroot-soup
  - core.server.entity-consume-default
  - core.server.entity-consume-boost
  - core.server.entity-consume-dried-kelp
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.of(value).get(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:stick'` | Item ID or stack used to create the stack. |
| `key` | `'minecraft:food'` | Selects the entry to read. |

Read `stack.get('minecraft:food')` first. Check for `null` before reading any fields.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const food = Item.of('minecraft:stick').get('minecraft:food')
	console.info('entity-consume-nonfood ' + (food == null))
})
```

## What it does

A stick has no `minecraft:food` component. The null check returns `true`.
