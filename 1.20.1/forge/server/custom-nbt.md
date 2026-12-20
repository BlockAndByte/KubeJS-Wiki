---
title: "Filter an ingredient by NBT"
topic_id: core.server.custom-nbt
kind: guide
folders:
  - server_scripts
examples:
  - core.server.custom-nbt.example1
---

Look for `CORE1201 custom-nbt` in the log.

Save this in `kubejs/server_scripts/custom-nbt.js`. Start the server.

```javascript
// Filter an ingredient by NBT.
ServerEvents.loaded(event => {
	const stick = Item.of('minecraft:stick')
	const coal = Item.of('minecraft:coal')
	// Filter an ingredient by NBT.
	const graded = Ingredient.customNBT('minecraft:stick', nbt => nbt.grade === 1)
	console.info(
		'CORE1201 custom-nbt tagged ' +
			[
				graded.test(stick),
				graded.test(stick.withNBT({ grade: 1 })),
				graded.test(coal.withNBT({ grade: 1 })),
				graded.test(stick.withNBT({ grade: 2 }))
			].join('/') +
			' END'
	)
})
```

## What it does

Use `Ingredient.customNBT('minecraft:stick', nbt => nbt.grade === 1)`. The predicate accepted grade one and rejected an untagged stick, grade two and coal with the right grade. An NBT predicate matched the marked diamond hoe with value 7 and rejected the same tool with value 8.
