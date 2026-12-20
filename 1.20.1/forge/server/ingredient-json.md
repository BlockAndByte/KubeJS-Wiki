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
	console.info('count ' + [total, qty, keys, map.size].join('/'))
	const ing = Ingredient.of('minecraft:stick')
	const tag = Ingredient.of('#minecraft:planks')
	console.info(
		'classes ' +
			[loaded != null, absent == null, map.getSize() === 0].join('/')
	)
	console.info(
		'wrapped ' +
			[Utils.isWrapped(Text.of('X')), Utils.isWrapped('X'), Utils.isWrapped(null)].join(
				'/'
			)
	)
	console.info(
		'match ' +
			[
				ing.canBeUsedForMatching(),
				tag.canBeUsedForMatching(),
				String(ing.toJson()),
				String(tag.toJson())
			].join('/')
	)
})
```

## What it does

Both tested ingredients returned true from `canBeUsedForMatching()`. The result of `toJson()` used the item key for a stick and the tag key for the planks tag.
