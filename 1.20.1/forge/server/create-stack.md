---
title: "Create an item stack"
topic_id: core.server.create-stack
kind: guide
folders:
  - server_scripts
examples:
  - core.server.create-stack.example1
---

Look for `CORE1201 create-stack` in the log.

Save this in `kubejs/server_scripts/create-stack.js`. Start the server.

```javascript
// Create an item stack.
ServerEvents.loaded(event => {
	const s = Item.of('minecraft:stick')
	// Pass the item and count or data.
	const pair = Item.of(s, 2)
	// Pass the item and NBT.
	const tagged = Item.of(s, { test: 1 })
	// Pass the item, count and NBT.
	const stack = Item.of(s, 3, { test: 1 })
	console.info(
		'CORE1201 create-stack count ' +
			[
				s.count,
				pair.count,
				tagged.count,
				stack.count,
				stack.withCount(0).isEmpty(),
				stack.withCount(4).count
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 create-stack id ' +
			[s.mod, s.id, s.idLocation, Item.getId(Item.getItem(s.id))].join('/') +
			' END'
	)
})
```

## What it does

Use `Item.of('minecraft:stick')` for one stick. The second argument can be a count or NBT. For both, pass the count first and the compound last. The check produced stacks of one, two and three without altering the original. Passing an existing stack by itself reused the original. Adding a count, NBT or both produced a separate stack. The new NBT merged with nested data and replaced a matching field. A count of zero returned an empty stack.
