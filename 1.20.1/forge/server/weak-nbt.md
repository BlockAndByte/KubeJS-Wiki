---
title: "Match part of a stack tag"
topic_id: core.server.weak-nbt
kind: guide
folders:
  - server_scripts
examples:
  - core.server.weak-nbt.example1
---

Look for `weak-nbt` in the log.

Save this in `kubejs/server_scripts/weak-nbt.js`. Start the server.

## Syntax

`marked.weakNBT()`

`marked.weakNBT().test(input)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `input` | `marked` | Candidate value to check against the predicate. |

`stack.weakNBT()` builds a partial NBT filter. Test the matching and extra fields separately.

## Example

```javascript
// Match part of a stack tag.
ServerEvents.loaded(event => {
	// Start with an untagged stick.
	const plain = Item.of('minecraft:stick')
	// Require grade one.
	const marked = plain.withNBT({ grade: 1 })
	// Add a second field.
	const extra = marked.withNBT({ counted: 2 })
	// Create the partial filter.
	const weak = marked.weakNBT()
	// The first argument identifies the item. The second supplies its NBT.
	const identical = Item.of('minecraft:stick', { grade: 1 })
	console.info(
		'weak-nbt repeated ' +
			[
				weak.test(marked),
				weak.test(marked.copy()),
				weak.test(identical),
				weak.test(extra),
				// The first argument identifies the item. The second supplies its NBT.
				weak.test(Item.of('minecraft:stick', { grade: 2 }))
			].join('/')
	)
	console.info(
		'weak-nbt weak ' +
			[
				marked.weakNBT().test(marked),
				marked.weakNBT().test(extra),
				marked.weakNBT().test(plain)
			].join('/')
	)
})
```

## What it does

The partial ingredient accepted a copied stick with the requested grade and a stack with an extra field. It rejected another grade. A partial match on a stick with `grade:1` allowed an extra key and rejected a missing grade or `grade:2`. The platform helper accepted an extra field when the required grade matched. A plain hoe failed.

## Issues

> The ingredient from `raw.weakNBT()` rejected the original stick tagged with `{grade: 1}` but accepted `raw.copy()`. The two stacks passed `isNBTEqual`. In this case, testing the copied stack avoids the mismatch. The same behavior occurred with `IngredientHelper.weakNBT()`. Equal double tags on the original ordered compound and the copied compound gave different results. Passing the matching SNBT string also worked.
