---
title: "Copy stack set entries into a list"
topic_id: core.server.stack-set-list
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-set-list.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/stack-set-list.js`

```javascript
// Copy stack set entries into a list.
ServerEvents.loaded(event => {
	const Stacks = Java.loadClass('dev.latvian.mods.kubejs.item.ItemStackSet')
	const set = new Stacks()
	const plain = Item.of('minecraft:stick')
	// The first argument identifies the item. The second supplies its NBT.
	const named = Item.of('minecraft:stick', { kind: 'test' })
	const count = Item.of('4x minecraft:stick')
	const empty = set.isEmpty() && set.getFirst().isEmpty()
	set.add(plain)
	set.add(count)
	set.add(named)
	set.add(Item.empty)
	const copy = set.toList()
	const size = copy.size()
	copy.clear()
	// Copy stack set entries into a list.
	const single = new Stacks(plain, count)
	const sized = new Stacks(5)
	sized.add(plain)
	console.info(
		'contents ' +
			[
				empty,
				size,
				set.size(),
				set.toArray().length,
				set.contains(count),
				set.contains(named),
				set.contains(Item.empty)
			].join('/')
	)
	console.info(
		'copies ' +
			[single.size(), single.getFirst().count, sized.size(), copy.size()].join('/')
	)
})
```

## What it does

The set returned two entries from both `toList()` and `toArray()`. Clearing the returned list left both entries in the set. Calling `iterator()`, `forEach()` or `spliterator().forEachRemaining()` visited the same two distinct items. Sort the IDs if order matters.
