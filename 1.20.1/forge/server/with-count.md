---
title: "Copy a stack with a different count"
topic_id: core.server.with-count
kind: guide
folders:
  - server_scripts
examples:
  - core.server.with-count.example1
---

Look for `with-count` in the log.

Save this in `kubejs/server_scripts/with-count.js`. Start the server.

## Syntax

`stack.withCount(count).isEmpty()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `count` | `0` | Number of items in the resulting stack. |

`stack.withCount(count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `count` | `4` | Number of items in the resulting stack. |

`stack.withCount(count)` returns a stack with the specified quantity.

## Example

```javascript
// Copy a stack with a different count.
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
		'with-count count ' +
			[
				s.count,
				pair.count,
				tagged.count,
				stack.count,
				stack.withCount(0).isEmpty(),
				stack.withCount(4).count
			].join('/')
	)
})
```

## What it does

Calling `stack.withCount(4)` on three sticks returned four. Passing zero produced an empty stack.
