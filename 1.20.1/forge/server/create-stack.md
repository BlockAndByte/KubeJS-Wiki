---
title: "Create an item stack"
topic_id: core.server.create-stack
kind: guide
folders:
  - server_scripts
examples:
  - core.server.create-stack.example1
---

Look for `create-stack` in the log.

Save this in `kubejs/server_scripts/create-stack.js`. Start the server.

## Syntax

`Item.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:stick'` | Item ID or stack used to create the stack. |

`Item.of(item, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `s` | Item or stack to use. |
| `count` | `2` | Number of items in the new stack. |

`Item.of(item, count, nbt)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `s` | Item or stack to use. |
| `count` | `3` | Number of items in the new stack. |
| `nbt` | `{ test: 1 }` | NBT data to apply. |

`Item.of(item, count, nbt)` takes an item, a quantity and a compound. The two-argument examples supply either quantity or data.

## Example

```javascript
// Create an item stack.
ServerEvents.loaded(event => {
	// Start with one plain stick.
	const s = Item.of('minecraft:stick')
	// Build a stack from the item and the requested count.
	const pair = Item.of(s, 2)
	// The first argument identifies the item. The second supplies its NBT.
	const tagged = Item.of(s, { test: 1 })
	// Pass the item, count and NBT.
	const stack = Item.of(s, 3, { test: 1 })
	console.info(
		'create-stack count ' +
			[
				s.count,
				pair.count,
				tagged.count,
				stack.count,
				stack.withCount(0).isEmpty(),
				stack.withCount(4).count
			].join('/')
	)
	console.info(
		'create-stack id ' +
			[s.mod, s.id, s.idLocation, Item.getId(Item.getItem(s.id))].join('/')
	)
})
```

## What it does

Use `Item.of('minecraft:stick')` for one stick. The second argument can be a count or NBT. For both, pass the count first and the compound last. The check produced stacks of one, two and three without altering the original. Passing an existing stack by itself reused the original. Adding a count, NBT or both produced a separate stack. The new NBT merged with nested data and replaced a matching field. A count of zero returned an empty stack.
