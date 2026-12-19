---
title: "Copy a stack with a different count"
topic_id: core.server.with-count
kind: guide
folders:
  - server_scripts
examples:
  - core.server.with-count.example1
---

Look for `CORE1201 with-count` in the log.

Save this in `kubejs/server_scripts/with-count.js`. Start the server.

```javascript
// Copy a stack with a different count.
ServerEvents.loaded(event => {
	const s = Item.of('minecraft:stick')
	// Pass the item and count or data.
	const pair = Item.of(s, 2)
	// Pass the item and NBT.
	const tagged = Item.of(s, { test: 1 })
	// Pass the item, count and NBT.
	const stack = Item.of(s, 3, { test: 1 })
	console.info(
		'CORE1201 with-count count ' +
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
})
```

## What it does

Calling `stack.withCount(4)` on three sticks returned four. Passing zero produced an empty stack.
