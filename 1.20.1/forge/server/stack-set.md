---
title: "Collect distinct item stacks"
topic_id: core.server.stack-set
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-set.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/stack-set.js`

```javascript
// Collect distinct item stacks.
ServerEvents.loaded(event => {
	const Stacks = Java.loadClass('dev.latvian.mods.kubejs.item.ItemStackSet')
	const set = new Stacks()
	const plain = Item.of('minecraft:stick')
	// Pass the item and NBT.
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
	// Collect distinct item stacks.
	const single = new Stacks(plain, count)
	const sized = new Stacks(5)
	sized.add(plain)
	console.info(
		'CORE1201 contents ' +
			[
				empty,
				size,
				set.size(),
				set.toArray().length,
				set.contains(count),
				set.contains(named),
				set.contains(Item.empty)
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 copies ' +
			[single.size(), single.getFirst().count, sized.size(), copy.size()].join('/') +
			' END'
	)
})
```

## What it does

Create an `ItemStackSet` with `Java.loadClass('dev.latvian.mods.kubejs.item.ItemStackSet')` and a constructor call. Adding one stick and four identical sticks kept the first count. A stick with different NBT created another entry. Empty stacks were ignored. Adding the same item twice with `addItem` created a single entry. Removing four sticks with `remove` removed the stick entry regardless of count. A for-of loop visited one apple and one stick in a two-item set.
