---
title: "Filter an ingredient by NBT"
topic_id: core.server.custom-nbt
kind: guide
folders:
  - server_scripts
examples:
  - core.server.custom-nbt.example1
---

Look for `custom-nbt` in the log.

Save this in `kubejs/server_scripts/custom-nbt.js`. Start the server.

## Syntax

`Ingredient.customNBT(parent, predicate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `parent` | `'minecraft:stick'` | Base ingredient that must match before the additional condition is checked. |
| `predicate` | `nbt => { … }` | Decides which values match. |

Pass the required item and a function that tests its NBT. The function receives the tag.

## Example

```javascript
// Filter an ingredient by NBT.
ServerEvents.loaded(event => {
	// Use a stick as the required item.
	const stick = Item.of('minecraft:stick')
	// Test another item with the same grade.
	const coal = Item.of('minecraft:coal')
	// Filter an ingredient by NBT.
	const graded = Ingredient.customNBT('minecraft:stick', nbt => nbt.grade === 1)
	console.info(
		'custom-nbt tagged ' +
			[
				graded.test(stick),
				graded.test(stick.withNBT({ grade: 1 })),
				graded.test(coal.withNBT({ grade: 1 })),
				graded.test(stick.withNBT({ grade: 2 }))
			].join('/')
	)
})
```

## What it does

Use `Ingredient.customNBT('minecraft:stick', nbt => nbt.grade === 1)`. The predicate accepted grade one and rejected an untagged stick, grade two and coal with the right grade. An NBT predicate matched the marked diamond hoe with value 7 and rejected the same tool with value 8.
