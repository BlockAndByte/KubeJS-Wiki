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

`kubejs/server_scripts/stack-set.js`

## Syntax

`new Stacks()` creates an empty `ItemStackSet`. The example compares entries with different counts and NBT.

## Example

```javascript
// Collect distinct item stacks.
ServerEvents.loaded(event => {
	// Load the stack set class.
	const Stacks = Java.loadClass('dev.latvian.mods.kubejs.item.ItemStackSet')
	// Start with an empty set.
	const set = new Stacks()
	// Prepare a single stick.
	const plain = Item.of('minecraft:stick')
	// The first argument identifies the item. The second supplies its NBT.
	const named = Item.of('minecraft:stick', { kind: 'test' })
	// Change only the count.
	const count = Item.of('4x minecraft:stick')
	// Check the initial set and first stack.
	const empty = set.isEmpty() && set.getFirst().isEmpty()
	set.add(plain)
	set.add(count)
	set.add(named)
	set.add(Item.empty)
	// Copy the entries into a list.
	const copy = set.toList()
	// Record the size before clearing the copy.
	const size = copy.size()
	copy.clear()
	// Collect distinct item stacks.
	const single = new Stacks(plain, count)
	// Create a set with initial capacity five.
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

Create an `ItemStackSet` with `Java.loadClass('dev.latvian.mods.kubejs.item.ItemStackSet')` and a constructor call. Adding one stick and four identical sticks kept the first count. A stick with different NBT created another entry. Empty stacks were ignored. Adding the same item twice with `addItem` created a single entry. Removing four sticks with `remove` removed the stick entry regardless of count. A for-of loop visited one apple and one stick in a two-item set.
