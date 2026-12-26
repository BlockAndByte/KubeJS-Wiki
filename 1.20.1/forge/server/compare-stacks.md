---
title: "Compare item stacks"
topic_id: core.server.compare-stacks
kind: guide
folders:
  - server_scripts
examples:
  - core.server.compare-stacks.example1
---

Look for `compare-stacks` in the log.

Save this in `kubejs/server_scripts/compare-stacks.js`. Start the server.

## Syntax

`s.areItemsEqual(other)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `other` | `tagged` | Second value to compare. |

`s.areItemsEqual(other)` compares item identity. Check `isNBTEqual` separately for tag data.

## Example

```javascript
// Compare item stacks.
ServerEvents.loaded(event => {
	// Start with a plain stick.
	const s = Item.of('minecraft:stick')
	// Build a stack from the item and the requested count.
	const pair = Item.of(s, 2)
	// The first argument identifies the item. The second supplies its NBT.
	const tagged = Item.of(s, { test: 1 })
	// Pass the item, count and NBT.
	const stack = Item.of(s, 3, { test: 1 })
	// Compare against a different item.
	const pick = Item.of('minecraft:diamond_pickaxe')
	console.info(
		'compare-stacks equal ' +
			[
				stack.equalsIgnoringCount(tagged),
				s.areItemsEqual(tagged),
				s.isNBTEqual(tagged),
				s.isNBTEqual(pair),
				s.areItemsEqual(pick)
			].join('/')
	)
})
```

## What it does

Use `areItemsEqual` for shared item identity. A plain stick and a tagged stick matched, while `isNBTEqual` distinguished their tags. `equalsIgnoringCount` matched two stacks carrying the same data at different counts. Two distinct sticks with the same NBT but counts of two and five compared equal with `===`. Changing the count of the copy left the original at two. Compare `.count` separately when quantity matters.
