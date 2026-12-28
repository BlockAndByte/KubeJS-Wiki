---
title: "Ignore stack tags"
topic_id: core.server.ignore-nbt
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ignore-nbt.example1
---

Look for `ignore-nbt` in the log.

Save this in `kubejs/server_scripts/ignore-nbt.js`. Start the server.

## Syntax

`marked.ignoreNBT().test(input)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `input` | `plain` | Candidate value to check against the predicate. |

`stack.ignoreNBT()` builds a filter that ignores extra data on the same item.

## Example

```javascript
// Ignore stack tags.
ServerEvents.loaded(event => {
	// Prepare an unenchanted hoe.
	let basic = Item.of('minecraft:diamond_hoe')
	// Pass the enchantment and level.
	let tool = basic.enchant('minecraft:unbreaking', 2)
	// Start with an untagged stick.
	let plain = Item.of('minecraft:stick')
	// Add the required grade.
	let marked = plain.withNBT({ grade: 1 })
	// Add another field.
	let extra = marked.withNBT({ counted: 2 })
	console.info(
		'ignore-nbt ignore ' +
			[
				marked.ignoreNBT().test(plain),
				marked.ignoreNBT().test(extra),
				marked.ignoreNBT().test(tool)
			].join('/')
	)
})
```

## What it does

The ingredient from `ignoreNBT()` matched a plain stick and a stick with extra fields. It rejected a hoe.
