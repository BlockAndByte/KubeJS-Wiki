---
title: "Read ingredient JSON"
topic_id: core.recipes.ingredient-json
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.ingredient-json.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/ingredient-json.js`

```javascript
// Read ingredient JSON.
ServerEvents.loaded(event => {
	const loaded = Java.tryLoadClass('net.minecraft.world.item.ItemStack')
	const absent = Java.tryLoadClass('net.minecraft.world.item.NoSuchItemStack')
	const map = Utils.newCountingMap()
	const log = Java.createConsole('AuditCore')
	// Read ingredient JSON.
	log.infof('Fixture %s %s', 'wrappers', 'ok')
	// Read ingredient JSON.
	map.set('stick', 3)
	// Read ingredient JSON.
	map.add('stick', 4)
	// Read ingredient JSON.
	map.add('apple', 2)
	const total = map.totalCount
	const qty = map.get('stick')
	const keys = map.keys.size()
	map.clear()
	console.info('CORE1201 count ' + [total, qty, keys, map.size].join('/') + ' END')
	const ing = Ingredient.of('minecraft:stick')
	const tag = Ingredient.of('#minecraft:planks')
	console.info(
		'CORE1201 classes ' +
			[loaded != null, absent == null, map.getSize() === 0].join('/') +
			' END'
	)
	console.info(
		'CORE1201 wrapped ' +
			[Utils.isWrapped(Text.of('X')), Utils.isWrapped('X'), Utils.isWrapped(null)].join(
				'/'
			) +
			' END'
	)
	console.info(
		'CORE1201 match ' +
			[
				ing.canBeUsedForMatching(),
				tag.canBeUsedForMatching(),
				String(ing.toJson()),
				String(tag.toJson())
			].join('/') +
			' END'
	)
})
```

## What it does

Both tested ingredients returned true from `canBeUsedForMatching()`. The result of `toJson()` used the item key for a stick and the tag key for the planks tag.
